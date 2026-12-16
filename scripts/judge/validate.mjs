// Runs the judge harness locally against known code for every coding problem:
//   solutions  the seed's own solutions (Java, Python, TypeScript; JavaScript is the
//              TypeScript solution with its types stripped) must be Accepted
//   starters   the starter code in every language must compile and run (not Accepted)
// Uses local toolchains (python3, node, javac/java, g++) and Docker for Go.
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
// C++ and Go solutions are written separately (scripts/judge/solutions-cpp-go.json) until they are merged into the seed.
let extra = {}
try {
  extra = JSON.parse(readFileSync('scripts/judge/solutions-cpp-go.json', 'utf8'))
} catch {
  extra = {}
}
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

async function execute(lang, code, stdin, dir) {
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
for (const lang of langs) {
  if (lang === 'go' && !goAvailable()) {
    console.log('skip go: docker image golang:1.23-alpine not present (docker pull golang:1.23-alpine)')
    continue
  }
  for (const p of seed) {
    if (only && !p.id.includes(only)) continue
    const spec = specs[p.id]
    let code = mode === 'solutions' ? p.solution?.code?.[KEY[lang]] || extra[p.id]?.[KEY[lang]] : p.starterCode?.[KEY[lang]] || starterFor(lang, spec)
    if (!code) continue
    if (lang === 'javascript' && mode === 'solutions') code = (await transform(code, { loader: 'ts' })).code
    if (lang === 'javascript' && mode === 'starters') code = starterFor('javascript', spec)
    const cases = tests[p.id]
    const program = buildProgram(lang, spec, code)
    const res = await execute(lang, program.code, buildStdin(spec, cases), join(work, `${lang}-${p.id}`))
    const report = buildReport({ spec, cases, stdout: res.stdout, stderr: res.stderr, compileError: res.compileError, exitCode: res.status, engine: 'local', userStart: program.userStart, userLines: program.userLines })
    checked++
    const ok = mode === 'solutions' ? report.verdict === 'Accepted' : report.verdict !== 'Compile Error' && report.cases.some((c) => c.output !== null || (c.error && !/crashed/.test(c.error)))
    const line = `${ok ? 'ok  ' : 'FAIL'} ${lang.padEnd(10)} ${p.id.padEnd(52)} ${report.verdict} ${report.passed}/${report.total}${report.slowestMs !== null ? ` slowest ${report.slowestMs.toFixed(1)} ms` : ''}`
    if (!ok) {
      const bad = report.cases.find((c) => !c.passed)
      failures.push(`${line}\n     ${report.compileError.slice(0, 900) || (bad ? `input ${bad.input.slice(0, 200)}\n     expected ${bad.expected.slice(0, 200)}\n     got ${bad.output?.slice(0, 200)} ${bad.error ?? ''}` : report.stderr.slice(0, 600))}`)
    }
    if (process.env.VERBOSE || !ok) console.log(line)
  }
}
rmSync(work, { recursive: true, force: true })
console.log(`\n${checked - failures.length}/${checked} passed (${mode})`)
if (failures.length) {
  console.log('\n' + failures.join('\n\n'))
  process.exit(1)
}
