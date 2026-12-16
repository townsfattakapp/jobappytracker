// Runs the judge harness locally against known code for every coding problem:
//   solutions  the seed's own solutions (Java, Python, TypeScript; JavaScript is the
//              TypeScript solution with its types stripped) must be Accepted
//   starters   the starter code in every language must compile and run (not Accepted)
// Uses local toolchains (python3, node, javac/java, g++) and Docker for Go, or, with
// CODE_RUNNER_URL set (plus CODE_RUNNER_TOKEN if it needs one), the deployed code runner
// itself, so the production sandbox can be checked end to end.
// Usage: node scripts/judge/validate.mjs [solutions|starters] [language,...] [problem-id-substring]
import { build, transform } from 'esbuild'
import { execFileSync, spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const mode = process.argv[2] || 'solutions'
const langs = (process.argv[3] || 'python,javascript,typescript,java,cpp,go').split(',')
const only = process.argv[4] || ''

await build({ entryPoints: { harness: 'src/lib/judge/harness.ts', verdict: 'src/lib/judge/verdict.ts' }, outdir: 'scratch/judge-validate', bundle: true, platform: 'node', format: 'esm', outExtension: { '.js': '.mjs' }, logLevel: 'silent' })
const { buildProgram, buildStdin, starterFor } = await import('../../scratch/judge-validate/harness.mjs')
const { buildReport } = await import('../../scratch/judge-validate/verdict.mjs')

const specs = JSON.parse(readFileSync('src/data/judge/specs.json', 'utf8'))
const tests = JSON.parse(readFileSync('src/data/judge/tests.json', 'utf8'))
const seedText = readFileSync('src/data/javaDsaSeed.ts', 'utf8')
const seed = JSON.parse(seedText.slice(seedText.indexOf('= [') + 2, seedText.lastIndexOf(']') + 1))

const KEY = { java: 'Java', python: 'Python', typescript: 'TypeScript', javascript: 'TypeScript', cpp: 'C++', go: 'Go' }
const work = mkdtempSync(join(tmpdir(), 'judge-'))

function run(cmd, args, input, opts = {}) {
  const r = spawnSync(cmd, args, { input, encoding: 'utf8', timeout: opts.timeout ?? 60000, maxBuffer: 64 * 1024 * 1024, cwd: opts.cwd })
  return { stdout: r.stdout ?? '', stderr: (r.stderr ?? '') + (r.error ? String(r.error) : ''), status: r.status ?? (r.signal ? 137 : 1) }
}

function goAvailable() {
  try {
    execFileSync('docker', ['image', 'inspect', 'golang:1.23-alpine'], { stdio: 'ignore' })
    return true
  } catch {
    return false
  }
}

const REMOTE = process.env.CODE_RUNNER_URL?.trim().replace(/\/$/, '')
const REMOTE_LANG = { python: 'python', javascript: 'javascript', typescript: 'typescript', java: 'java', cpp: 'c++', go: 'go' }

async function executeRemote(lang, code, stdin) {
  const token = process.env.CODE_RUNNER_TOKEN?.trim()
  const res = await fetch(`${REMOTE}/execute`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify({ language: REMOTE_LANG[lang], version: '*', files: [{ content: code }], stdin, run_timeout: 10000, compile_timeout: 20000 }),
    signal: AbortSignal.timeout(60000),
  })
  const data = await res.json()
  if (!res.ok || data.message) throw new Error(data.message || `runner returned ${res.status}`)
  const compileError = data.compile?.code ? `${data.compile.stdout ?? ''}${data.compile.stderr ?? ''}` : ''
  const stderr = [data.run?.stderr ?? '', data.run?.signal ? `Process killed by ${data.run.signal}` : ''].filter(Boolean).join('\n')
  return { stdout: data.run?.stdout ?? '', stderr, status: data.run?.code ?? (compileError ? 1 : 0), compileError }
}

async function execute(lang, code, stdin, dir) {
  if (REMOTE) return executeRemote(lang, code, stdin)
  mkdirSync(dir, { recursive: true })
  if (lang === 'python') {
    writeFileSync(join(dir, 'prog.py'), code)
    return { ...run('python3', ['prog.py'], stdin, { cwd: dir }), compileError: '' }
  }
  if (lang === 'javascript' || lang === 'typescript') {
    const js = lang === 'typescript' ? (await transform(code, { loader: 'ts' })).code : code
    writeFileSync(join(dir, 'prog.js'), js)
    return { ...run('node', ['--stack-size=65500', 'prog.js'], stdin, { cwd: dir }), compileError: '' }
  }
  if (lang === 'java') {
    writeFileSync(join(dir, 'prog.java'), code.replace(/^public\s+(?=(final\s+)?class\b)/gm, ''))
    const c = run('javac', ['-nowarn', '-d', 'out', 'prog.java'], '', { cwd: dir, timeout: 120000 })
    if (c.status !== 0) return { stdout: '', stderr: '', status: 1, compileError: c.stderr }
    return { ...run('java', ['-Xss512m', '-cp', 'out', 'Main'], stdin, { cwd: dir }), compileError: '' }
  }
  if (lang === 'cpp') {
    writeFileSync(join(dir, 'prog.cc'), code)
    const c = run('g++', ['-O2', '-std=gnu++20', '-o', 'prog', 'prog.cc'], '', { cwd: dir, timeout: 180000 })
    if (c.status !== 0) return { stdout: '', stderr: '', status: 1, compileError: c.stderr }
    return { ...run('./prog', [], stdin, { cwd: dir }), compileError: '' }
  }
  if (lang === 'go') {
    writeFileSync(join(dir, 'prog.go'), code)
    writeFileSync(join(dir, 'stdin.txt'), stdin)
    const r = run('docker', ['run', '--rm', '-v', `${dir}:/w`, '-w', '/w', 'golang:1.23-alpine', 'sh', '-c', 'go build -o prog prog.go 2>build.err; if [ -s build.err ]; then cat build.err >&2; exit 3; fi; ./prog < stdin.txt'], '', { timeout: 240000 })
    if (r.status === 3) return { stdout: '', stderr: '', status: 1, compileError: r.stderr }
    return { ...r, compileError: '' }
  }
  throw new Error(lang)
}

const failures = []
let checked = 0
const jobs = []
for (const lang of langs) {
  if (lang === 'go' && !REMOTE && !goAvailable()) {
    console.log('skip go: docker image golang:1.23-alpine not present (docker pull golang:1.23-alpine)')
    continue
  }
  for (const p of seed) {
    if (only && !p.id.includes(only)) continue
    jobs.push({ lang, p })
  }
}
const slowest = []
async function check({ lang, p }) {
    const spec = specs[p.id]
    let code = mode === 'solutions' ? p.solution?.code?.[KEY[lang]] : p.starterCode?.[KEY[lang]] || starterFor(lang, spec)
    if (!code) return
    if (lang === 'javascript' && mode === 'solutions') code = (await transform(code, { loader: 'ts' })).code
    if (lang === 'javascript' && mode === 'starters') code = starterFor('javascript', spec)
    const cases = tests[p.id]
    const program = buildProgram(lang, spec, code)
    const started = Date.now()
    let res
    try {
      res = await execute(lang, program.code, buildStdin(spec, cases), join(work, `${lang}-${p.id}`))
    } catch (e) {
      checked++
      failures.push(`FAIL ${lang.padEnd(10)} ${p.id.padEnd(52)} runner error: ${e.message}`)
      console.log(failures.at(-1))
      return
    }
    slowest.push([Date.now() - started, `${lang} ${p.id}`])
    const report = buildReport({ spec, cases, stdout: res.stdout, stderr: res.stderr, compileError: res.compileError, exitCode: res.status, engine: REMOTE ? 'runner' : 'local', userStart: program.userStart, userLines: program.userLines })
    checked++
    const ok = mode === 'solutions' ? report.verdict === 'Accepted' : report.verdict !== 'Compile Error' && report.cases.some((c) => c.output !== null || (c.error && !/crashed/.test(c.error)))
    const line = `${ok ? 'ok  ' : 'FAIL'} ${lang.padEnd(10)} ${p.id.padEnd(52)} ${report.verdict} ${report.passed}/${report.total}${report.slowestMs !== null ? ` slowest ${report.slowestMs.toFixed(1)} ms` : ''}`
    if (!ok) {
      const bad = report.cases.find((c) => !c.passed)
      failures.push(`${line}\n     ${report.compileError.slice(0, 900) || (bad ? `input ${bad.input.slice(0, 200)}\n     expected ${bad.expected.slice(0, 200)}\n     got ${bad.output?.slice(0, 200)} ${bad.error ?? ''}` : report.stderr.slice(0, 600))}`)
    }
    if (process.env.VERBOSE || !ok) console.log(line)
}
// Local toolchains run one at a time; a remote runner gets a few requests at once.
const pool = Math.max(1, Number(process.env.PARALLEL || (REMOTE ? 6 : 1)))
let next = 0
await Promise.all(Array.from({ length: pool }, async () => {
  while (next < jobs.length) await check(jobs[next++])
}))
rmSync(work, { recursive: true, force: true })
if (REMOTE) console.log(`\nslowest round trips: ${slowest.sort((a, b) => b[0] - a[0]).slice(0, 5).map(([ms, what]) => `${what} ${ms} ms`).join(', ')}`)
console.log(`\n${checked - failures.length}/${checked} passed (${mode})`)
if (failures.length) {
  console.log('\n' + failures.join('\n\n'))
  process.exit(1)
}
