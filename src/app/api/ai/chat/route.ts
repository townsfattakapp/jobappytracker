import { NextResponse } from 'next/server'
import { auth } from '../../../../lib/auth'
import { AI_PROVIDER_IDS, type AiMessage, type AiProviderId } from '../../../../lib/ai/types'
import { getUserAiKeySummary } from '../../../../lib/server/aiKeys'
import { aiAvailability, runAi } from '../../../../lib/server/ai'
import { getEntitlement, SIGN_IN_MESSAGE } from '../../../../lib/server/entitlement'
import { consumeUsage, releaseUsage, usageToday } from '../../../../lib/server/entitlements'
import { platformConfigFor } from '../../../../lib/server/settings'
import { rateLimited } from '../../../../lib/server/rateLimit'

export const maxDuration = 60
export const dynamic = 'force-dynamic'

const MAX_MESSAGES = 80
const MAX_TOTAL_CHARS = 120_000
// AI is meant to be included: reaching this means the server has no provider key configured, which is not the learner's fault.
const NO_KEY_MESSAGE = "AI isn't available on this site right now. Try again later, or add your own Groq, Gemini, Mistral, OpenRouter or OpenAI key in Settings to use it meanwhile."

/** Tells the client whether AI can run for this account and why not otherwise. */
export async function GET() {
  const session = await auth()
  if (!session?.user?.id) {
    const availability = await aiAvailability(null)
    return NextResponse.json({ signedIn: false, access: false, available: false, serverConfigured: availability.providers.length > 0, userKey: null, reason: 'Sign in to use AI.' })
  }
  const [entitlement, userKey, availability] = await Promise.all([getEntitlement(session.user.id), getUserAiKeySummary(session.user.id), aiAvailability(session.user.id)])
  const serverConfigured = availability.providers.filter((p) => p !== 'fixture').length > 0 || availability.providers.includes('fixture')
  const hasKey = Boolean(userKey) || serverConfigured
  const preview = entitlement.access ? null : await previewAllowance(session.user.id, session.user.email)
  const allowed = entitlement.access || (preview !== null && preview.remaining > 0)
  const available = availability.enabled && allowed && hasKey
  const reason = !availability.enabled ? 'AI features are switched off right now.' : !allowed ? PREVIEW_USED_MESSAGE : !hasKey ? NO_KEY_MESSAGE : null
  return NextResponse.json({ signedIn: true, access: entitlement.access, status: entitlement.status, available, serverConfigured, userKey, reason, preview })
}

/** Accounts without a pass get a small daily AI allowance: one short practice interview with its scorecard. */
const PREVIEW_KEY = 'ai.preview'
const PREVIEW_USED_MESSAGE = "You've used today's free AI practice. It resets at 5:30 am IST, or a pass unlocks full-length rounds now."

async function previewAllowance(userId: string, email: string | null | undefined): Promise<{ used: number; limit: number; remaining: number }> {
  const [config, used] = await Promise.all([platformConfigFor(userId, email), usageToday(userId, PREVIEW_KEY)])
  const limit = config.limits.previewAiCallsPerDay ?? 0
  return { used, limit, remaining: Math.max(0, limit - used) }
}

function sanitizeMessages(input: unknown): AiMessage[] | null {
  if (!Array.isArray(input) || input.length === 0 || input.length > MAX_MESSAGES) return null
  const out: AiMessage[] = []
  let total = 0
  for (const item of input) {
    if (!item || typeof item !== 'object') return null
    const { role, content } = item as { role?: unknown; content?: unknown }
    if (role !== 'system' && role !== 'user' && role !== 'assistant') return null
    if (typeof content !== 'string') return null
    total += content.length
    if (total > MAX_TOTAL_CHARS) return null
    out.push({ role, content })
  }
  return out
}

/** Learner chat (tutor, lessons, general mock rounds) through the AI gateway: policy, provider order, timeout, retry, fallback, accounting. */
export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null)
    if (!body) return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
    const { messages: rawMessages, temperature = 0.3, json = false, provider = 'auto', maxTokens } = body
    const budget = typeof maxTokens === 'number' && Number.isFinite(maxTokens) ? Math.min(8000, Math.max(256, Math.floor(maxTokens))) : undefined
    const messages = sanitizeMessages(rawMessages)
    if (!messages) return NextResponse.json({ error: 'Invalid or oversized messages array' }, { status: 400 })
    const session = await auth()
    const userId = session?.user?.id
    if (!userId) return NextResponse.json({ error: SIGN_IN_MESSAGE, code: 'sign_in' }, { status: 401 })
    const limited = rateLimited(req, 'ai.chat', 30, 60_000, userId)
    if (limited) return limited
    const entitlement = await getEntitlement(userId, session.user?.email)
    let metered = false
    if (!entitlement.access) {
      const config = await platformConfigFor(userId, session.user?.email)
      const usage = await consumeUsage(userId, PREVIEW_KEY, config.limits.previewAiCallsPerDay ?? 0)
      if (!usage.allowed) return NextResponse.json({ error: PREVIEW_USED_MESSAGE, code: 'preview_used', entitlement, preview: { used: usage.used, limit: usage.limit, remaining: 0 } }, { status: 402 })
      metered = true
    }
    const gate = { userId }
    const prefer = typeof provider === 'string' && (AI_PROVIDER_IDS as string[]).includes(provider) ? (provider as AiProviderId) : null
    const outcome = await runAi({ feature: 'chat', messages, temperature: typeof temperature === 'number' ? temperature : 0.3, json: Boolean(json), maxTokens: budget, sensitivity: 'normal', userId: gate.userId, preferProvider: prefer })
    if (!outcome.ok) {
      if (metered) await releaseUsage(userId, PREVIEW_KEY).catch(() => undefined)
      const { kind, errorId, message } = outcome.error
      const friendly =
        kind === 'auth' ? 'The AI provider rejected an API key. If you added your own key in Settings, check it there; otherwise try again in a few minutes.' : kind === 'rate_limit' ? 'The AI provider is rate limiting requests. Wait a moment and try again.' : kind === 'not_configured' ? NO_KEY_MESSAGE : kind === 'disabled' ? 'AI features are switched off right now.' : kind === 'timeout' ? 'The AI provider took too long to answer. Try again.' : kind === 'malformed' ? 'The AI sent back a reply the app could not read. Try again.' : 'The AI provider is unavailable right now.'
      return NextResponse.json({ error: `${friendly} (ref ${errorId})`, code: kind === 'not_configured' ? 'no_key' : kind, errorId, details: message }, { status: kind === 'not_configured' || kind === 'disabled' ? 400 : 502 })
    }
    return NextResponse.json({ content: outcome.result.content, provider: `${outcome.result.provider}/${outcome.result.model}`, requestId: outcome.result.requestId })
  } catch (err) {
    console.error('AI gateway error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
