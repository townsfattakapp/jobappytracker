import { newErrorId, logEvent } from '../server/log'
import { AI_FEATURES, AiError, type AiAdapter, type AiAttempt, type AiGatewayError, type AiProviderId, type AiRequest, type AiResult, type AiUsage } from './types'
import type { AiPolicy } from './policy'
import { extractJsonObject } from './json'

/**
 * The gateway core. Pure apart from the injected dependencies, so tests can
 * drive provider failures, timeouts, malformed output, rate limits and
 * fallback without a network.
 */
export interface UsageRecord {
  requestId: string
  userId: string | null
  feature: string
  provider: AiProviderId | null
  model: string | null
  status: 'ok' | 'error' | 'skipped'
  errorKind: string | null
  errorId: string | null
  promptChars: number
  promptTokens: number | null
  completionTokens: number | null
  latencyMs: number
  attempts: number
  sensitivity: AiRequest['sensitivity']
}

export interface GatewayDeps {
  adapters: AiAdapter[]
  policy: AiPolicy
  record: (row: UsageRecord) => Promise<void>
  fetchImpl?: typeof fetch
  sleep?: (ms: number) => Promise<void>
  now?: () => number
  /** Calls the learner made today, for the per-user daily cap. */
  callsToday?: (userId: string) => Promise<number>
  /** Told what happened to a pooled learner key (cooldown on rate limits, invalid on auth failures, cleared on success). */
  onKeyOutcome?: (keyId: string, outcome: 'ok' | 'rate_limit' | 'auth', detail: { message?: string; retryAfterMs?: number | null }) => Promise<void>
}

export type GatewayOutcome<T> = { ok: true; result: AiResult<T> } | { ok: false; error: AiGatewayError }

const RETRYABLE = new Set(['rate_limit', 'timeout', 'server', 'network', 'malformed'])

export { extractJsonObject }

/** Sent when a reply was not the JSON asked for. */
const JSON_NUDGE = 'Your previous reply was not a valid JSON object of the requested shape. Reply with only the JSON object.'

/** Provider/model candidates for a request in policy order, honouring configuration, the learner's own key and data-handling rules. */
export interface Candidate {
  adapter: AiAdapter
  model: string
  apiKey: string
  own: boolean
  /** Id of the learner's pooled key behind apiKey, when it came from the pool. */
  keyId?: string
  /** Other models of the same provider, tried only when `model` turns out to be retired or unknown. */
  alternates?: string[]
}

/**
 * Providers retire models (Gemini 2.0 Flash in June 2026, GPT-4o mini in January 2027).
 * A model the provider reports as missing is skipped for a while, so every request
 * does not pay for a failing call, and the provider's next model answers instead.
 */
const MODEL_GONE_MS = 6 * 60 * 60 * 1000
const goneModels = new Map<string, number>()
const goneKey = (provider: AiProviderId, model: string) => `${provider}:${model}`
export function markModelGone(provider: AiProviderId, model: string, at: number) {
  goneModels.set(goneKey(provider, model), at + MODEL_GONE_MS)
}
export function isModelGone(provider: AiProviderId, model: string, at: number) {
  const until = goneModels.get(goneKey(provider, model))
  if (until === undefined) return false
  if (until > at) return true
  goneModels.delete(goneKey(provider, model))
  return false
}
export function resetModelHealth() {
  goneModels.clear()
}
/** A provider answer that means the model itself does not exist (any more), not that the request was bad. */
export function isModelUnavailable(e: { kind: string; message: string }) {
  return e.kind === 'validation' && /^model unavailable/.test(e.message)
}

export function resolveCandidates(req: AiRequest, deps: GatewayDeps): Candidate[] {
  const policy = deps.policy
  const fp = policy.features[req.feature]
  const order = fp?.providers.length ? fp.providers : policy.providerOrder
  const out: Candidate[] = []
  const push = (id: AiProviderId, own: boolean, apiKey: string, keyId?: string) => {
    const adapter = deps.adapters.find((a) => a.id === id)
    if (!adapter || !apiKey) return
    if (out.some((o) => o.adapter.id === id && (!own || o.apiKey === apiKey))) return
    const at = (deps.now ?? Date.now)()
    const preferred = [fp?.models[id], ...adapter.models].filter((m): m is string => Boolean(m))
    const ordered = Array.from(new Set(preferred))
    const live = ordered.filter((m) => !isModelGone(id, m, at))
    // When every model is marked gone, try them all again rather than give up on the provider.
    const [model, ...alternates] = live.length ? live : ordered
    out.push({ adapter, model, apiKey, own, ...(keyId ? { keyId } : {}), ...(alternates.length ? { alternates } : {}) })
  }
  // The learner's own keys first (one provider, every key of the pool in rotation order), then platform keys in policy order.
  const own = req.userKeys?.keys.length ? req.userKeys : req.userKey ? { provider: req.userKey.provider, keys: [{ id: '', key: req.userKey.key }] } : null
  if (own && order.includes(own.provider)) for (const k of own.keys) push(own.provider, true, k.key, k.id || undefined)
  if (req.preferProvider) push(req.preferProvider, false, deps.adapters.find((a) => a.id === req.preferProvider)?.keyFromEnv() ?? '')
  for (const id of order) push(id, false, deps.adapters.find((a) => a.id === id)?.keyFromEnv() ?? '')
  if (req.sensitivity === 'sensitive') {
    // Sensitive content goes to one provider only: the learner's own key(s), or the first allowed configured provider. No cross-provider fallback.
    const allowed = policy.sensitiveProviders.length ? out.filter((o) => o.own || policy.sensitiveProviders.includes(o.adapter.id)) : out
    const first = allowed[0]
    return first ? allowed.filter((o) => o.adapter.id === first.adapter.id && o.own === first.own) : []
  }
  return out
}

export async function runGateway<T = Record<string, unknown>>(req: AiRequest, deps: GatewayDeps, validate?: (data: Record<string, unknown>) => T | null): Promise<GatewayOutcome<T>> {
  const now = deps.now ?? (() => Date.now())
  const sleep = deps.sleep ?? ((ms: number) => new Promise((r) => setTimeout(r, ms)))
  const fetchImpl = deps.fetchImpl ?? fetch
  const requestId = `ai_${newErrorId().slice(2).toLowerCase()}`
  const started = now()
  const promptChars = req.messages.reduce((s, m) => s + m.content.length, 0)
  const attempts: AiAttempt[] = []
  const fail = async (kind: AiGatewayError['kind'], message: string, provider: AiProviderId | null = null, model: string | null = null): Promise<GatewayOutcome<T>> => {
    const errorId = newErrorId()
    logEvent(kind === 'disabled' || kind === 'not_configured' || kind === 'policy' ? 'info' : 'warn', 'ai.request_failed', { errorId, requestId, feature: req.feature, kind, message, attempts: attempts.length, provider })
    await deps.record({ requestId, userId: req.userId, feature: req.feature, provider, model, status: kind === 'disabled' || kind === 'not_configured' || kind === 'policy' ? 'skipped' : 'error', errorKind: kind, errorId, promptChars, promptTokens: null, completionTokens: null, latencyMs: now() - started, attempts: attempts.length, sensitivity: req.sensitivity })
    return { ok: false, error: { errorId, kind, message, attempts } }
  }
  const featureDef = AI_FEATURES.find((f) => f.key === req.feature)
  if (!featureDef) return fail('policy', `unknown feature ${req.feature}`)
  if (!deps.policy.enabled) return fail('disabled', 'AI is switched off by the administrator')
  if (!deps.policy.features[req.feature]?.enabled) return fail('disabled', `AI is switched off for ${featureDef.label}`)
  if (featureDef.sensitive && req.sensitivity !== 'sensitive') return fail('policy', `${req.feature} must be sent as sensitive`)
  if (deps.policy.dailyCallsPerUser > 0 && req.userId && deps.callsToday) {
    const used = await deps.callsToday(req.userId)
    if (used >= deps.policy.dailyCallsPerUser) return fail('rate_limit', `daily AI allowance of ${deps.policy.dailyCallsPerUser} calls reached`)
  }
  const candidates = resolveCandidates(req, deps)
  if (!candidates.length) return fail('not_configured', 'no AI provider is configured for this request')
  const temperature = typeof req.temperature === 'number' && req.temperature >= 0 && req.temperature <= 2 ? req.temperature : 0.3
  const maxTokens = Math.min(8000, Math.max(64, req.maxTokens ?? 1200))
  let lastKind: AiGatewayError['kind'] = 'server'
  let lastMessage = 'no provider answered'
  for (const c of candidates) {
    for (const model of [c.model, ...(c.alternates ?? [])]) {
      let modelGone = false
      let nudged = false
      let messages = req.messages
      // The provider's own JSON mode, and the reply budget; both relax after the provider refuses the model's JSON.
      let providerJson = Boolean(req.json)
      let tokens = maxTokens
      for (let attempt = 0; attempt <= deps.policy.maxRetries; attempt++) {
        const t0 = now()
        const controller = new AbortController()
        const timer = setTimeout(() => controller.abort(), deps.policy.timeoutMs)
        try {
          const reply = await c.adapter.call({ model, messages, temperature, json: providerJson, maxTokens: tokens, signal: controller.signal, fetchImpl }, c.apiKey)
          clearTimeout(timer)
          const latencyMs = now() - t0
          let data: T | null = null
          let content = reply.content
          if (req.json) {
            const parsed = extractJsonObject(reply.content)
            const valid = parsed ? (validate ? validate(parsed) : (parsed as unknown as T)) : null
            if (!valid) {
              attempts.push({ provider: c.adapter.id, model, status: 'error', errorKind: parsed ? 'validation' : 'malformed', latencyMs })
              lastKind = parsed ? 'validation' : 'malformed'
              lastMessage = parsed ? 'provider JSON did not match the expected shape' : 'provider did not return JSON'
              if (!nudged && attempt < deps.policy.maxRetries) {
                nudged = true
                messages = [...req.messages, { role: 'user', content: JSON_NUDGE }]
                continue
              }
              break
            }
            data = valid
            // Callers parse the content again: hand them the object as clean JSON, not the reply it was read from.
            content = JSON.stringify(parsed)
          }
          attempts.push({ provider: c.adapter.id, model, status: 'ok', latencyMs })
          if (c.keyId && deps.onKeyOutcome) await deps.onKeyOutcome(c.keyId, 'ok', {}).catch(() => undefined)
          const usage: AiUsage = reply.usage
          await deps.record({ requestId, userId: req.userId, feature: req.feature, provider: c.adapter.id, model: reply.model, status: 'ok', errorKind: null, errorId: null, promptChars, promptTokens: usage.promptTokens, completionTokens: usage.completionTokens, latencyMs: now() - started, attempts: attempts.length, sensitivity: req.sensitivity })
          return { ok: true, result: { content, data, provider: c.adapter.id, model: reply.model, usage, latencyMs: now() - started, attempts, requestId } }
        } catch (error) {
          clearTimeout(timer)
          const e = error instanceof AiError || (error && typeof error === 'object' && (error as { name?: string }).name === 'AiError' && 'kind' in error) ? (error as AiError) : new AiError('server', (error as Error)?.message || 'provider failure')
          attempts.push({ provider: c.adapter.id, model, status: 'error', errorKind: e.kind, latencyMs: now() - t0 })
          lastKind = e.kind
          lastMessage = e.message
          if (isModelUnavailable(e)) {
            markModelGone(c.adapter.id, model, now())
            logEvent('warn', 'ai.model_unavailable', { requestId, provider: c.adapter.id, model, message: e.message })
            modelGone = true
            break
          }
          if (c.keyId && deps.onKeyOutcome && (e.kind === 'auth' || e.kind === 'rate_limit')) {
            // A pooled learner key that is rejected or rate limited is set aside and the next key of the pool is tried at once.
            await deps.onKeyOutcome(c.keyId, e.kind, { message: e.message, retryAfterMs: e.retryAfterMs ?? null }).catch(() => undefined)
            break
          }
          if (e.kind === 'auth' || !RETRYABLE.has(e.kind)) break
          if (e.kind === 'malformed' && providerJson) {
            // The provider's JSON mode refused the model's output (Groq answers 400 json_validate_failed): the same request
            // tends to fail the same way, so ask again without that mode, with room to finish, and read the JSON here.
            logEvent('warn', 'ai.json_mode_refused', { requestId, provider: c.adapter.id, model, message: e.message })
            providerJson = false
            tokens = Math.min(8000, tokens * 2)
            if (!nudged) {
              nudged = true
              messages = [...req.messages, { role: 'user', content: JSON_NUDGE }]
            }
            continue
          }
          if (attempt < deps.policy.maxRetries) await sleep(Math.min(e.retryAfterMs ?? 500 * 2 ** attempt, 5000))
        }
      }
      // A retired model moves on to the provider's next model; anything else moves on to the next candidate.
      if (!modelGone) break
    }
    // Next candidate: another key of the learner's pool, or the next provider (sensitive requests stay on one provider).
  }
  return fail(lastKind, lastMessage, candidates[candidates.length - 1]?.adapter.id ?? null, candidates[candidates.length - 1]?.model ?? null)
}
