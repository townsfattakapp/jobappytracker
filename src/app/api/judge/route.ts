import { NextResponse } from 'next/server'
import { requireAccess } from '../../../lib/server/entitlement'
import { rateLimited } from '../../../lib/server/rateLimit'
import { runInSandbox } from '../../../lib/server/sandbox'
import { buildProgram, buildStdin, JUDGE_LANGUAGES, type JudgeCase, type JudgeLanguage, type ProblemSpec } from '../../../lib/judge/harness'
import { buildReport } from '../../../lib/judge/verdict'
import specsJson from '../../../data/judge/specs.json'
import testsJson from '../../../data/judge/tests.json'

export const maxDuration = 60
export const dynamic = 'force-dynamic'

const SPECS = specsJson as unknown as Record<string, ProblemSpec>
const TESTS = testsJson as unknown as Record<string, JudgeCase[]>
const MAX_CODE = 50_000

/**
 * Judges a coding-problem solution: "run" checks the problem's visible examples,
 * "submit" checks every test, hidden ones included. The learner's code is wrapped
 * in a per-language harness (lib/judge/harness.ts) and run once on the sandbox.
 */
export async function POST(req: Request) {
  // Running code is part of the pass, as on /api/run.
  const gate = await requireAccess()
  if (gate instanceof NextResponse) return gate
  const limited = rateLimited(req, 'judge', 20, 60_000, gate.userId)
  if (limited) return limited

  let body: { problemId?: unknown; language?: unknown; code?: unknown; mode?: unknown }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }
  const problemId = typeof body.problemId === 'string' ? body.problemId : ''
  const spec = SPECS[problemId]
  const cases = TESTS[problemId]
  if (!spec || !cases) return NextResponse.json({ error: 'This problem has no tests yet' }, { status: 404 })
  const language = typeof body.language === 'string' ? (body.language.toLowerCase() as JudgeLanguage) : null
  if (!language || !JUDGE_LANGUAGES.includes(language)) return NextResponse.json({ error: `Unsupported language. Use one of: ${JUDGE_LANGUAGES.join(', ')}` }, { status: 400 })
  const code = typeof body.code === 'string' ? body.code : ''
  if (!code.trim()) return NextResponse.json({ error: 'Write your solution first: the editor is empty' }, { status: 400 })
  if (code.length > MAX_CODE) return NextResponse.json({ error: `Code is too long (max ${MAX_CODE / 1000}k characters)` }, { status: 413 })
  const mode = body.mode === 'submit' ? 'submit' : 'run'
  const selected = mode === 'submit' ? cases : cases.filter((c) => c.visible)

  const program = buildProgram(language, spec, code)
  const started = Date.now()
  try {
    const result = await runInSandbox(language, program.code, buildStdin(spec, selected), { maxOutput: 4_000_000 })
    const report = buildReport({ spec, cases: selected, stdout: result.stdout, stderr: result.stderr, compileError: result.compileError, exitCode: result.exitCode, engine: result.engine, userStart: program.userStart, userLines: program.userLines })
    return NextResponse.json({ mode, ...report, timeMs: Date.now() - started })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Code runner failed'
    const timedOut = /abort|timeout/i.test(message)
    const busy = /^busy:/.test(message)
    return NextResponse.json({ error: busy ? 'The code runner is busy right now. Wait a few seconds and run again; your code is still here.' : timedOut ? 'The sandbox took too long to respond. Try again in a moment.' : `Code runner unavailable: ${message}`, code: busy ? 'busy' : timedOut ? 'timeout' : 'unavailable' }, { status: busy ? 503 : 502 })
  }
}
