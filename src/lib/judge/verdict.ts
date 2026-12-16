import { isDesign, MARK, type JudgeCase, type ProblemSpec } from './spec'

export type Verdict = 'Accepted' | 'Wrong Answer' | 'Runtime Error' | 'Time Limit Exceeded' | 'Memory Limit Exceeded' | 'Compile Error'

export interface CaseResult {
  index: number
  visible: boolean
  /** Inputs as the problem shows them, e.g. `nums = [2,7,11,15], target = 9`. */
  input: string
  expected: string
  output: string | null
  passed: boolean
  error: string | null
  ms: number | null
  /** Whatever the learner printed while this case ran. */
  stdout: string
}

export interface JudgeReport {
  verdict: Verdict
  passed: number
  total: number
  /** Every visible case, plus the first failing hidden case (as LeetCode shows it). */
  cases: CaseResult[]
  hiddenTotal: number
  hiddenPassed: number
  compileError: string
  stderr: string
  /** Slowest case that ran, in milliseconds, with its input size for context. */
  slowestMs: number | null
  engine: string
}

interface RawRun {
  ran: boolean
  ok: boolean
  value: unknown
  error: string | null
  ms: number | null
  stdout: string
}

/** Splits the program's output into per-case results and the learner's own prints. */
export function parseRuns(stdout: string, count: number): RawRun[] {
  const runs: RawRun[] = Array.from({ length: count }, () => ({ ran: false, ok: false, value: undefined, error: null, ms: null, stdout: '' }))
  let current = -1
  const printed: string[][] = Array.from({ length: count }, () => [])
  for (const line of stdout.split('\n')) {
    if (line.startsWith(MARK)) {
      const rest = line.slice(MARK.length + 1)
      const kind = rest[0]
      const parts = rest.slice(2)
      const sp1 = parts.indexOf(' ')
      const index = Number.parseInt(sp1 === -1 ? parts : parts.slice(0, sp1), 10)
      if (!Number.isInteger(index) || index < 0 || index >= count) continue
      if (kind === 'B') {
        current = index
        runs[index].ran = true
        continue
      }
      const afterIndex = parts.slice(sp1 + 1)
      const sp2 = afterIndex.indexOf(' ')
      const ms = Number.parseFloat(afterIndex.slice(0, sp2))
      const payload = afterIndex.slice(sp2 + 1)
      runs[index].ms = Number.isFinite(ms) ? ms : null
      try {
        const value = JSON.parse(payload)
        if (kind === 'R') {
          runs[index].ok = true
          runs[index].value = value
        } else {
          runs[index].error = String(value)
        }
      } catch {
        runs[index].error = kind === 'R' ? 'Your function returned a value the judge could not read' : payload
      }
      current = -1
      continue
    }
    if (current >= 0) printed[current].push(line)
  }
  runs.forEach((r, i) => {
    r.stdout = printed[i].join('\n').replace(/^\n+|\n+$/g, '')
  })
  return runs
}

function sortKey(v: unknown): string {
  return JSON.stringify(v)
}

/** Go returns nil for empty slices; treat a null where a list is expected as an empty list. */
function nullsToLists(got: unknown, expected: unknown): unknown {
  if (Array.isArray(expected)) {
    if (got === null) return []
    if (Array.isArray(got)) return got.map((g, i) => nullsToLists(g, expected[i] ?? (Array.isArray(expected[0]) ? expected[0] : undefined)))
  }
  return got
}

function normalize(v: unknown, compare: ProblemSpec['compare']): unknown {
  if (!Array.isArray(v)) return v
  if (compare === 'sorted') return [...v].sort((a, b) => (sortKey(a) < sortKey(b) ? -1 : sortKey(a) > sortKey(b) ? 1 : 0))
  if (compare === 'nested') {
    const inner = v.map((x) => (Array.isArray(x) ? [...x].sort((a, b) => (sortKey(a) < sortKey(b) ? -1 : sortKey(a) > sortKey(b) ? 1 : 0)) : x))
    return inner.sort((a, b) => (sortKey(a) < sortKey(b) ? -1 : sortKey(a) > sortKey(b) ? 1 : 0))
  }
  return v
}

function deepEqual(a: unknown, b: unknown): boolean {
  if (typeof a === 'number' && typeof b === 'number') return Number.isInteger(a) && Number.isInteger(b) ? a === b : Math.abs(a - b) <= 1e-5
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => deepEqual(x, b[i]))
  return a === b
}

export function sameAnswer(spec: ProblemSpec, got: unknown, expected: unknown): boolean {
  const fixed = nullsToLists(got, expected)
  return deepEqual(normalize(fixed, spec.compare), normalize(expected, spec.compare))
}

const MAX_SHOWN = 600

function clipJson(v: unknown): string {
  const s = JSON.stringify(v)
  if (s === undefined) return 'undefined'
  if (s.length <= MAX_SHOWN) return s
  const count = Array.isArray(v) ? ` (${v.length} items)` : ''
  return `${s.slice(0, MAX_SHOWN)}…${count}`
}

export function describeInput(spec: ProblemSpec, c: JudgeCase): string {
  if (isDesign(spec)) return `${clipJson(c.ops)}\n${clipJson(c.args)}`
  return spec.params
    .map(([name, type], i) => {
      if (type === 'CycleList') {
        const [vals, pos] = c.args[i] as [unknown[], number]
        return `head = ${clipJson(vals)}, pos = ${pos}`
      }
      return `${type === 'Graph' ? spec.label || name : name} = ${clipJson(c.args[i])}`
    })
    .join(', ')
}

/** Moves line numbers in compiler and runtime messages from the generated program back to the learner's code. */
export function remapLines(text: string, userStart: number, userLines: number): string {
  return text.replace(/((?:prog|main|Main|solution)\.(?:java|cc|cpp|go|py|ts|js)|line)([: ])(\d+)/g, (match, file: string, sep: string, num: string) => {
    const n = Number.parseInt(num, 10)
    if (n >= userStart && n < userStart + userLines) return `${file === 'line' ? 'line' : 'your code'}${sep}${n - userStart + 1}`
    return match
  })
}

export function buildReport(args: {
  spec: ProblemSpec
  cases: JudgeCase[]
  stdout: string
  stderr: string
  compileError: string
  exitCode: number
  engine: string
  userStart: number
  userLines: number
}): JudgeReport {
  const { spec, cases, engine, userStart, userLines } = args
  const compileError = remapLines(args.compileError.trim(), userStart, userLines)
  const stderr = remapLines(args.stderr.trim(), userStart, userLines).slice(0, 4000)
  const total = cases.length
  const hiddenTotal = cases.filter((c) => !c.visible).length
  // Interpreted languages report syntax errors on stderr before any case starts.
  const loadError = !args.stdout.includes(MARK) && /SyntaxError|IndentationError|TabError|error TS\d+/.test(stderr) ? stderr : ''
  if ((compileError || loadError) && !args.stdout.includes(MARK)) {
    return { verdict: 'Compile Error', passed: 0, total, cases: [], hiddenTotal, hiddenPassed: 0, compileError: (compileError || loadError).slice(0, 6000), stderr: compileError ? stderr : '', slowestMs: null, engine }
  }
  const runs = parseRuns(args.stdout, total)
  const outOfMemory = /Memory limit exceeded|MemoryError|OutOfMemoryError|std::bad_alloc|heap out of memory|runtime: out of memory/i.test(stderr)
  const killed = !outOfMemory && (/killed|SIGKILL|signal 9|timed? ?out|Time limit|SIGXCPU/i.test(stderr) || args.exitCode === 137 || args.exitCode === 124)
  const results: CaseResult[] = cases.map((c, i) => {
    const r = runs[i]
    let error = r.error
    if (!r.ran) error = !runs.some((x) => x.ran) && stderr ? `Your code stopped before the first test ran: ${stderr.split('\n').filter((l) => l.trim()).pop() ?? stderr}` : null
    else if (!r.ok && !error) error = outOfMemory ? 'Memory limit exceeded: the program ran out of memory on this case' : killed ? 'Time limit exceeded: the program was stopped while running this case' : `Your program crashed on this case${stderr ? `: ${stderr.split('\n').find((l) => l.trim()) ?? ''}` : ''}`
    const passed = r.ok && sameAnswer(spec, r.value, c.expected)
    return { index: i, visible: c.visible, input: describeInput(spec, c), expected: clipJson(c.expected), output: r.ok ? clipJson(nullsToLists(r.value, c.expected)) : null, passed, error, ms: r.ms, stdout: r.stdout.slice(0, 2000) }
  })
  const passed = results.filter((r) => r.passed).length
  const firstBad = results.find((r) => !r.passed)
  let verdict: Verdict = 'Accepted'
  if (firstBad) {
    const anyStopped = runs.some((r) => !r.ran || (!r.ok && !r.error))
    if (outOfMemory && anyStopped) verdict = 'Memory Limit Exceeded'
    else if (firstBad.error && /time limit/i.test(firstBad.error)) verdict = 'Time Limit Exceeded'
    else if (anyStopped && killed) verdict = 'Time Limit Exceeded'
    else if (firstBad.error || !runs[firstBad.index].ran) verdict = 'Runtime Error'
    else verdict = 'Wrong Answer'
  }
  const shown = results.filter((r) => r.visible)
  if (firstBad && !firstBad.visible) shown.push(firstBad)
  const timed = results.filter((r) => r.ms !== null)
  return {
    verdict,
    passed,
    total,
    cases: shown,
    hiddenTotal,
    hiddenPassed: results.filter((r) => !r.visible && r.passed).length,
    compileError: compileError.slice(0, 6000),
    stderr,
    slowestMs: timed.length ? Math.max(...timed.map((r) => r.ms as number)) : null,
    engine,
  }
}
