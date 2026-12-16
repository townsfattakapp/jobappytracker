import specsJson from '../../data/judge/specs.json'
import { BILLING_REQUIRED_EVENT } from '../aiGatewayClient'
import { starterFor, type JudgeLanguage, type ProblemSpec } from './spec'
import type { JudgeReport } from './verdict'

export const JUDGE_SPECS = specsJson as unknown as Record<string, ProblemSpec>

export type JudgeMode = 'run' | 'submit'
export type JudgeResponse = JudgeReport & {
  mode: JudgeMode
  timeMs: number
  /** Free plan, daily submission used: the examples were checked and this many hidden tests were not run. */
  lockedHidden?: number
  /** The account has no pass (runs and submissions are metered per day). */
  freePlan?: boolean
}

export class JudgeError extends Error {
  code: string
  constructor(message: string, code = 'error') {
    super(message)
    this.code = code
  }
}

export function hasJudge(problemId: string | undefined | null): boolean {
  return Boolean(problemId && JUDGE_SPECS[problemId])
}

/** Editor ids ('cpp') to the display names the seed uses for starter code ('C++'). */
const DISPLAY: Record<JudgeLanguage, string> = { java: 'Java', python: 'Python', cpp: 'C++', go: 'Go', javascript: 'JavaScript', typescript: 'TypeScript' }

/** Starter code for a problem in an editor language; JavaScript is generated from the signature. */
export function starterCodeFor(problem: { id: string; starterCode?: Record<string, string> }, language: JudgeLanguage): string {
  const own = problem.starterCode?.[DISPLAY[language]]
  if (own) return own
  const spec = JUDGE_SPECS[problem.id]
  return spec ? starterFor(language, spec) : ''
}

/** Runs a solution against the problem's tests on the server. */
export async function judgeSolution(problemId: string, language: JudgeLanguage, code: string, mode: JudgeMode): Promise<JudgeResponse> {
  let res: Response
  try {
    res = await fetch('/api/judge', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ problemId, language, code, mode }) })
  } catch {
    throw new JudgeError('Could not reach the code runner. Check your connection and try again.', 'network')
  }
  const data = (await res.json().catch(() => ({}))) as Partial<JudgeResponse> & { error?: string; code?: string }
  if (!res.ok || data.error) {
    if (res.status === 402 && typeof window !== 'undefined') window.dispatchEvent(new Event(BILLING_REQUIRED_EVENT))
    throw new JudgeError(data.error || `The code runner failed (${res.status})`, data.code || String(res.status))
  }
  return data as JudgeResponse
}
