import type { InterviewTurn } from '../../types'
import { AiRequestError, chatWithAI, extractJsonObject } from '../aiGatewayClient'
import { buildScorecardMessages, normalizeScorecard, type InterviewRound, type InterviewSetup, type Scorecard } from './config'

/** Errors that another attempt cannot fix: no pass, no key, signed out, AI switched off. */
const FINAL_CODES = new Set(['no_key', 'auth', 'disabled', 'preview_used', 'sign_in', '401', '402'])

/**
 * Asks the reviewer for a scorecard. A scorecard is long JSON; when the reply
 * is cut off or malformed the request is repeated once with more room, so the
 * candidate is not left with "the scorecard could not be generated".
 */
export async function requestScorecard(setup: InterviewSetup, history: InterviewTurn[], hintsUsed: number, elapsedMinutes: number, round: InterviewRound): Promise<Scorecard> {
  const messages = buildScorecardMessages(setup, history, hintsUsed, elapsedMinutes, round)
  let lastError: unknown = null
  for (const maxTokens of [4000, 7000]) {
    try {
      const raw = await chatWithAI({ messages, json: true, temperature: 0.2, maxTokens })
      return normalizeScorecard(extractJsonObject<Record<string, unknown>>(raw), round)
    } catch (err) {
      lastError = err
      if (err instanceof AiRequestError && FINAL_CODES.has(err.code)) break
    }
  }
  throw lastError instanceof Error ? lastError : new Error('The scorecard could not be generated')
}

export function countHints(history: InterviewTurn[]): number {
  return history.filter((t) => t.role === 'candidate' && (t.kind === 'hint' || /\bhint\b/i.test(t.content))).length
}
