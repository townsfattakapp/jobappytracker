// Prep code runner: a small HTTP service that runs untrusted code in throwaway
// Docker containers and answers with Piston's /api/v2/execute response shape,
// so the app talks to it through CODE_RUNNER_URL with no other changes.
//
// Each run: a fresh container from the sandbox image, no network, 512 MB memory
// with no swap, 1 CPU, 256 processes, all capabilities dropped, no privilege
// escalation, a non-root user, a 64 MB tmpfs work dir, and hard time limits.
// No npm dependencies; needs Node 20+ and the docker CLI.
import http from 'node:http'
import { spawn } from 'node:child_process'
import { randomBytes, timingSafeEqual } from 'node:crypto'
import os from 'node:os'

const PORT = Number(process.env.PORT || 2000)
const TOKEN = process.env.RUNNER_TOKEN || ''
const IMAGE = process.env.RUNNER_IMAGE || 'prep-runner-box:latest'
const RUNTIME = process.env.RUNNER_RUNTIME || '' // e.g. "runsc" when gVisor is installed
const PARALLEL = Math.max(1, Number(process.env.RUNNER_PARALLEL || os.cpus().length))
const MAX_QUEUE = Number(process.env.RUNNER_MAX_QUEUE || 64)
const MAX_OUTPUT = 8 * 1024 * 1024
const MAX_BODY = 6 * 1024 * 1024
const MAX_CODE = 100_000

const LANGUAGES = {
  python: { aliases: ['python', 'python3', 'py'], version: '3.13' },
  javascript: { aliases: ['javascript', 'js', 'node'], version: '22' },
  typescript: { aliases: ['typescript', 'ts'], version: '22' },
  java: { aliases: ['java'], version: '17' },
  cpp: { aliases: ['c++', 'cpp', 'g++'], version: '12' },
  go: { aliases: ['go', 'golang'], version: '1.23' },
}
const byAlias = new Map(Object.entries(LANGUAGES).flatMap(([id, l]) => l.aliases.map((a) => [a, id])))

let running = 0
const queue = []
function slot() {
  if (running < PARALLEL) {
    running++
    return Promise.resolve()
  }
  if (queue.length >= MAX_QUEUE) return Promise.reject(new Error('busy: the code runner queue is full'))
  return new Promise((resolve) => queue.push(resolve))
}
function release() {
  const next = queue.shift()
  if (next) next()
  else running--
}

function authorised(req) {
  if (!TOKEN) return true
  const given = Buffer.from(String(req.headers.authorization || '').replace(/^Bearer\s+/i, ''))
  const want = Buffer.from(TOKEN)
  return given.length === want.length && timingSafeEqual(given, want)
}

function runContainer(lang, code, stdin, compileTimeoutS, runTimeoutS) {
  return new Promise((resolve) => {
    const nonce = `@@RUNNER-COMPILE-${randomBytes(12).toString('hex')}@@`
    const name = `prep-run-${randomBytes(6).toString('hex')}`
    const args = [
      'run', '--rm', '-i', '--name', name,
      '--network', 'none',
      '--memory', '512m', '--memory-swap', '512m',
      '--cpus', '1', '--pids-limit', '256',
      '--cap-drop', 'ALL', '--security-opt', 'no-new-privileges',
      '--user', '65534:65534',
      '--tmpfs', '/box:rw,exec,nosuid,size=64m,uid=65534,gid=65534',
      '--tmpfs', '/tmp:rw,nosuid,size=64m,uid=65534,gid=65534',
      '--ulimit', 'fsize=67108864', '--ulimit', 'nofile=256:256',
      '-e', `SRC=${Buffer.from(code).toString('base64')}`,
      '-e', `NONCE=${nonce}`,
      '-e', `COMPILE_TIMEOUT=${compileTimeoutS}`,
      '-e', `RUN_TIMEOUT=${runTimeoutS}`,
      ...(RUNTIME ? ['--runtime', RUNTIME] : []),
      IMAGE, 'judge-run', lang,
    ]
    const child = spawn('docker', args, { stdio: ['pipe', 'pipe', 'pipe'] })
    let out = Buffer.alloc(0)
    let err = Buffer.alloc(0)
    let truncated = false
    const cap = (buf, chunk) => {
      if (buf.length + chunk.length > MAX_OUTPUT) {
        truncated = true
        child.kill('SIGKILL')
        spawn('docker', ['kill', name], { stdio: 'ignore' })
        return Buffer.concat([buf, chunk.subarray(0, Math.max(0, MAX_OUTPUT - buf.length))])
      }
      return Buffer.concat([buf, chunk])
    }
    child.stdout.on('data', (c) => (out = cap(out, c)))
    child.stderr.on('data', (c) => (err = cap(err, c)))
    // Backstop if docker itself hangs: compile + run limits plus container start-up.
    const hard = setTimeout(() => {
      spawn('docker', ['kill', name], { stdio: 'ignore' })
      child.kill('SIGKILL')
    }, (compileTimeoutS + runTimeoutS + 15) * 1000)
    child.on('close', (code, signal) => {
      clearTimeout(hard)
      const stdout = out.toString('utf8')
      let stderr = err.toString('utf8')
      const at = stderr.indexOf(`\n${nonce}\n`)
      if (at >= 0) {
        const compileOut = stderr.slice(at + nonce.length + 2)
        resolve({ compile: { stdout: '', stderr: compileOut, output: compileOut, code: 1, signal: null }, run: { stdout: '', stderr: '', output: '', code: null, signal: null } })
        return
      }
      if (truncated) stderr += '\nOutput limit exceeded; the program was stopped.'
      const killed = code === 137 || signal === 'SIGKILL'
      resolve({
        compile: { stdout: '', stderr: '', output: '', code: 0, signal: null },
        run: { stdout, stderr, output: stdout + stderr, code: killed ? null : code, signal: killed ? 'SIGKILL' : signal },
      })
    })
    child.on('error', (e) => {
      clearTimeout(hard)
      resolve({ error: `Could not start the sandbox: ${e.message}` })
    })
    child.stdin.on('error', () => {}) // the program may exit without reading its input
    child.stdin.end(stdin)
  })
}

function send(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify(body))
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', 'http://runner')
  if (req.method === 'GET' && url.pathname === '/health') return send(res, 200, { ok: true, running, queued: queue.length })
  if (!authorised(req)) return send(res, 401, { message: 'unauthorised' })
  if (req.method === 'GET' && url.pathname === '/api/v2/runtimes')
    return send(res, 200, Object.entries(LANGUAGES).map(([id, l]) => ({ language: l.aliases[0] === 'c++' ? 'c++' : id, version: l.version, aliases: l.aliases })))
  if (req.method !== 'POST' || url.pathname !== '/api/v2/execute') return send(res, 404, { message: 'not found' })

  let size = 0
  const chunks = []
  for await (const chunk of req) {
    size += chunk.length
    if (size > MAX_BODY) return send(res, 413, { message: 'request too large' })
    chunks.push(chunk)
  }
  let body
  try {
    body = JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    return send(res, 400, { message: 'invalid JSON' })
  }
  const lang = byAlias.get(String(body.language || '').toLowerCase())
  const code = body.files?.[0]?.content
  if (!lang) return send(res, 400, { message: `unsupported language ${body.language}` })
  if (typeof code !== 'string' || !code.trim()) return send(res, 400, { message: 'no code' })
  if (code.length > MAX_CODE) return send(res, 400, { message: 'code too long' })
  const stdin = typeof body.stdin === 'string' ? body.stdin : ''
  const compileTimeoutS = Math.min(30, Math.max(1, Math.round(Number(body.compile_timeout || 20000) / 1000)))
  const runTimeoutS = Math.min(20, Math.max(1, Math.round(Number(body.run_timeout || 10000) / 1000)))

  try {
    await slot()
  } catch (e) {
    return send(res, 503, { message: e.message })
  }
  try {
    const result = await runContainer(lang, code, stdin, compileTimeoutS, runTimeoutS)
    if (result.error) return send(res, 500, { message: result.error })
    send(res, 200, { language: lang, version: LANGUAGES[lang].version, ...result })
  } finally {
    release()
  }
})

server.listen(PORT, () => console.log(`prep runner on :${PORT}, ${PARALLEL} parallel, image ${IMAGE}${RUNTIME ? `, runtime ${RUNTIME}` : ''}`))
