import { NextResponse } from 'next/server'
import { auth } from '../../../lib/auth'
import { getEntitlement, SIGN_IN_MESSAGE } from '../../../lib/server/entitlement'
import { consumeUsage, releaseUsage } from '../../../lib/server/entitlements'
import { platformConfigFor } from '../../../lib/server/settings'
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
const RUN_KEY = 'judge.run.preview'
const SUBMIT_KEY = 'judge.submit.preview'

export async function POST(req: Request) {
  const session = await auth()
  const userId = session?.user?.id
  if (!userId) return NextResponse.json({ error: SIGN_IN_MESSAGE, code: 'sign_in' }, { status: 401 })
  const limited = rateLimited(req, 'judge', 20, 60_000, userId)
  if (limited) return limited
  const entitlement = await getEntitlement(userId, session.user?.email)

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
  let mode: 'run' | 'submit' = body.mode === 'submit' ? 'submit' : 'run'
  // Without a pass: real results on the examples every day, and one full submission a day, so a learner sees the
  // judge work before deciding. Once the free submission is used, Submit checks the examples and says what the
  // hidden tests would add.
  const metered: string[] = []
  let lockedHidden = 0
  if (!entitlement.access) {
    const { limits } = await platformConfigFor(userId, session.user?.email)
    if (mode === 'submit') {
      const sub = await consumeUsage(userId, SUBMIT_KEY, limits.previewSubmissionsPerDay ?? 0)
      if (sub.allowed) metered.push(SUBMIT_KEY)
      else {
        mode = 'run'
        lockedHidden = cases.filter((c) => !c.visible).length
      }
    }
    if (mode === 'run') {
      const run = await consumeUsage(userId, RUN_KEY, limits.previewCodeRunsPerDay ?? 0)
      if (!run.allowed) return NextResponse.json({ error: "You've used today's free runs. They reset at 5:30 am IST, or a pass gives you unlimited runs and submissions now.", code: 'preview_used', entitlement }, { status: 402 })
      metered.push(RUN_KEY)
    }
  }
  const selected = mode === 'submit' ? cases : cases.filter((c) => c.visible)

  const program = buildProgram(language, spec, code)
  const started = Date.now()
  try {
    const result = await runInSandbox(language, program.code, buildStdin(spec, selected), { maxOutput: 4_000_000 })
    const report = buildReport({ spec, cases: selected, stdout: result.stdout, stderr: result.stderr, compileError: result.compileError, exitCode: result.exitCode, engine: result.engine, userStart: program.userStart, userLines: program.userLines })
    return NextResponse.json({ mode, ...report, timeMs: Date.now() - started, ...(lockedHidden ? { lockedHidden } : {}), ...(entitlement.access ? {} : { freePlan: true }) })
  } catch (err) {
    // The sandbox failed, not the learner: give the free run or submission back.
    await Promise.all(metered.map((key) => releaseUsage(userId, key).catch(() => undefined)))
    const message = err instanceof Error ? err.message : 'Code runner failed'
    const timedOut = /abort|timeout/i.test(message)
    const busy = /^busy:/.test(message)
    return NextResponse.json({ error: busy ? 'The code runner is busy right now. Wait a few seconds and run again; your code is still here.' : timedOut ? 'The sandbox took too long to respond. Try again in a moment.' : `Code runner unavailable: ${message}`, code: busy ? 'busy' : timedOut ? 'timeout' : 'unavailable' }, { status: busy ? 503 : 502 })
  }
}
