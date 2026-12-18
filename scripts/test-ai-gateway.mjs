// Phase 6.5: AI gateway. Provider failure, timeout, malformed output, rate
// limit, retry, fallback, sensitive-data routing (no cross-provider
// fallback), policy switches, daily cap, learner keys, adapter request
// shapes (Gemini and OpenAI-compatible), usage accounting and output
// validators. No network: adapters are scripted.
import assert from 'node:assert/strict'
import test from 'node:test'
import { build } from 'esbuild'

process.env.NODE_ENV = 'test'
process.env.AI_FIXTURE = '1'
await build({
  entryPoints: { gateway: 'src/lib/ai/gateway.ts', adapters: 'src/lib/ai/adapters.ts', policy: 'src/lib/ai/policy.ts', validators: 'src/lib/ai/validators.ts', types: 'src/lib/ai/types.ts' },
  outdir: 'scratch/ai-tests',
  bundle: true,
  platform: 'node',
  format: 'esm',
  outExtension: { '.js': '.mjs' },
  external: ['drizzle-orm', 'drizzle-orm/*', 'pg', 'next/*'],
  logLevel: 'silent',
})
const { runGateway, resolveCandidates, extractJsonObject, resetModelHealth } = await import('../scratch/ai-tests/gateway.mjs')
const adapters = await import('../scratch/ai-tests/adapters.mjs')
const { DEFAULT_AI_POLICY, normalizeAiPolicy } = await import('../scratch/ai-tests/policy.mjs')
const v = await import('../scratch/ai-tests/validators.mjs')
const { AiError } = await import('../scratch/ai-tests/types.mjs')

/** Scripted adapter: each call pops the next step. */
function scripted(id, steps, models = [`${id}-model`]) {
  const calls = []
  return {
    id,
    label: id,
    models,
    calls,
    keyFromEnv: () => 'key',
    isConfigured: () => true,
    async call(input) {
      calls.push(input)
      const step = steps.shift() ?? { kind: 'ok', content: `${id} says hi` }
      if (step.kind === 'hang') await new Promise((_, reject) => input.signal.addEventListener('abort', () => reject(new AiError('timeout', 'timed out')), { once: true }))
      if (step.kind === 'error') throw new AiError(step.error, `${id} ${step.error}`, step.status ?? null, step.retryAfterMs ?? null)
      return { content: step.content, usage: { promptTokens: 7, completionTokens: 3 }, model: step.model ?? models[0] }
    },
  }
}
function deps(list, over = {}) {
  const records = []
  const sleeps = []
  const policy = normalizeAiPolicy({ ...DEFAULT_AI_POLICY, providerOrder: list.map((a) => a.id), timeoutMs: 50, maxRetries: 1, ...over.policy })
  return { adapters: list, policy, record: async (r) => void records.push(r), sleep: async (ms) => void sleeps.push(ms), records, sleeps, callsToday: over.callsToday, fetchImpl: over.fetchImpl }
}
const req = (over = {}) => ({ feature: 'chat', messages: [{ role: 'system', content: 'sys' }, { role: 'user', content: 'hello' }], sensitivity: 'normal', userId: 'u1', ...over })

test('server failure retries once then falls back to the next provider; every attempt and the final usage are recorded', async () => {
  const a = scripted('groq', [{ kind: 'error', error: 'server', status: 500 }, { kind: 'error', error: 'server', status: 502 }])
  const b = scripted('gemini', [{ kind: 'ok', content: 'b answered' }])
  const d = deps([a, b])
  const out = await runGateway(req(), d)
  assert.equal(out.ok, true)
  assert.equal(out.result.provider, 'gemini')
  assert.equal(out.result.content, 'b answered')
  assert.deepEqual(out.result.attempts.map((x) => `${x.provider}:${x.status}:${x.errorKind ?? ''}`), ['groq:error:server', 'groq:error:server', 'gemini:ok:'])
  assert.equal(d.sleeps.length, 1, 'backoff between retries on the same provider')
  assert.equal(d.records.length, 1)
  assert.equal(d.records[0].status, 'ok')
  assert.equal(d.records[0].attempts, 3)
  assert.equal(d.records[0].promptTokens, 7)
  assert.ok(/^ai_[a-f0-9]+$/.test(out.result.requestId))
})

test('timeouts abort the attempt and fall back; rate limits wait for retry-after then retry; auth errors skip straight to the next provider', async () => {
  const slow = scripted('groq', [{ kind: 'hang' }, { kind: 'hang' }])
  const ok = scripted('gemini', [])
  const d = deps([slow, ok])
  const out = await runGateway(req(), d)
  assert.equal(out.ok, true)
  assert.equal(out.result.provider, 'gemini')
  assert.deepEqual(out.result.attempts.map((x) => x.errorKind ?? 'ok'), ['timeout', 'timeout', 'ok'])

  const limited = scripted('mistral', [{ kind: 'error', error: 'rate_limit', status: 429, retryAfterMs: 1200 }, { kind: 'ok', content: 'after backoff' }])
  const d2 = deps([limited])
  const out2 = await runGateway(req(), d2)
  assert.equal(out2.ok, true)
  assert.equal(out2.result.content, 'after backoff')
  assert.deepEqual(d2.sleeps, [1200])

  const bad = scripted('openrouter', [{ kind: 'error', error: 'auth', status: 401 }])
  const good = scripted('openai', [])
  const d3 = deps([bad, good])
  const out3 = await runGateway(req(), d3)
  assert.equal(out3.ok, true)
  assert.equal(bad.calls.length, 1, 'no retry after an auth failure')
  assert.equal(out3.result.provider, 'openai')

  const all = scripted('groq', [{ kind: 'error', error: 'server' }, { kind: 'error', error: 'server' }])
  const d4 = deps([all])
  const out4 = await runGateway(req(), d4)
  assert.equal(out4.ok, false)
  assert.equal(out4.error.kind, 'server')
  assert.ok(/^E-[A-F0-9]{8}$/.test(out4.error.errorId), 'failures carry an error id')
  assert.equal(d4.records[0].status, 'error')
  assert.equal(d4.records[0].errorId, out4.error.errorId)
})

test('structured output: malformed JSON is nudged once, validation runs, and persistent garbage fails cleanly', async () => {
  const a = scripted('groq', [{ kind: 'ok', content: 'not json at all' }, { kind: 'ok', content: '```json\n{"answer": 42}\n```' }])
  const d = deps([a])
  const out = await runGateway(req({ json: true }), d, (data) => (typeof data.answer === 'number' ? { answer: data.answer } : null))
  assert.equal(out.ok, true)
  assert.deepEqual(out.result.data, { answer: 42 })
  assert.equal(a.calls.length, 2)
  assert.match(a.calls[1].messages[a.calls[1].messages.length - 1].content, /valid JSON object/)

  const wrongShape = scripted('groq', [{ kind: 'ok', content: '{"other": 1}' }, { kind: 'ok', content: '{"other": 2}' }])
  const fallback = scripted('gemini', [{ kind: 'ok', content: '{"answer": 7}' }])
  const d2 = deps([wrongShape, fallback])
  const out2 = await runGateway(req({ json: true }), d2, (data) => (typeof data.answer === 'number' ? { answer: data.answer } : null))
  assert.equal(out2.ok, true)
  assert.equal(out2.result.provider, 'gemini', 'validation failure falls back to the next provider')

  const garbage = scripted('groq', [{ kind: 'ok', content: 'x' }, { kind: 'ok', content: 'y' }])
  const out3 = await runGateway(req({ json: true }), deps([garbage]))
  assert.equal(out3.ok, false)
  assert.equal(out3.error.kind, 'malformed')
  assert.deepEqual(extractJsonObject('prefix {"a":1} suffix'), { a: 1 })
  assert.equal(extractJsonObject('[1,2]'), null)
})

test('sensitive requests go to exactly one provider and never fall back; the allow-list and the learner key are honoured', async () => {
  const a = scripted('groq', [{ kind: 'error', error: 'server' }, { kind: 'error', error: 'server' }])
  const b = scripted('gemini', [])
  const d = deps([a, b])
  const cands = resolveCandidates(req({ feature: 'resume.insights', sensitivity: 'sensitive' }), d)
  assert.equal(cands.length, 1)
  assert.equal(cands[0].adapter.id, 'groq')
  const out = await runGateway(req({ feature: 'resume.insights', sensitivity: 'sensitive' }), d)
  assert.equal(out.ok, false, 'no fallback for sensitive content')
  assert.equal(b.calls.length, 0, 'second provider never received the content')
  assert.equal(d.records[0].sensitivity, 'sensitive')

  const d2 = deps([a, b], { policy: { sensitiveProviders: ['gemini'] } })
  const cands2 = resolveCandidates(req({ feature: 'resume.insights', sensitivity: 'sensitive' }), d2)
  assert.deepEqual(cands2.map((c) => c.adapter.id), ['gemini'], 'only allow-listed providers may receive sensitive content')

  const cands3 = resolveCandidates(req({ feature: 'resume.insights', sensitivity: 'sensitive', userKey: { provider: 'gemini', key: 'own' } }), deps([a, b]))
  assert.deepEqual(cands3.map((c) => `${c.adapter.id}:${c.own}`), ['gemini:true'], 'the learner\'s own key wins for sensitive content')

  const mis = await runGateway(req({ feature: 'resume.insights', sensitivity: 'normal' }), deps([a, b]))
  assert.equal(mis.ok, false)
  assert.equal(mis.error.kind, 'policy', 'sensitive features cannot be sent as normal')
})

test('policy switches, daily cap, learner keys first, per-feature provider and model overrides', async () => {
  const a = scripted('groq', [])
  const b = scripted('gemini', [])
  const off = await runGateway(req(), deps([a, b], { policy: { enabled: false } }))
  assert.equal(off.ok, false)
  assert.equal(off.error.kind, 'disabled')
  const featureOff = await runGateway(req(), deps([a, b], { policy: { features: { chat: { enabled: false } } } }))
  assert.equal(featureOff.error.kind, 'disabled')
  const capped = await runGateway(req(), deps([a, b], { policy: { dailyCallsPerUser: 5 }, callsToday: async () => 5 }))
  assert.equal(capped.error.kind, 'rate_limit')
  const none = await runGateway(req(), deps([]))
  assert.equal(none.error.kind, 'not_configured')
  const withKey = resolveCandidates(req({ userKey: { provider: 'gemini', key: 'own' } }), deps([a, b]))
  assert.deepEqual(withKey.map((c) => `${c.adapter.id}:${c.own}`), ['gemini:true', 'groq:false'], 'own key first, then the shared order')
  const overridden = resolveCandidates(req(), deps([a, b], { policy: { features: { chat: { providers: ['gemini'], models: { gemini: 'g-custom' } } } } }))
  assert.deepEqual(overridden.map((c) => `${c.adapter.id}/${c.model}`), ['gemini/g-custom'])
  const normalized = normalizeAiPolicy({ timeoutMs: 999999, maxRetries: 9, providerOrder: ['nope', 'groq'], features: { chat: { models: { groq: '  llama  ' } } } })
  assert.equal(normalized.timeoutMs, 120000)
  assert.equal(normalized.maxRetries, 3)
  assert.deepEqual(normalized.providerOrder, ['groq'])
  assert.equal(normalized.features.chat.models.groq, 'llama')
})

test('a learner key pool rotates: a rate-limited key is set aside and the next key answers; rejected keys are marked invalid; sensitive requests stay on one provider', async () => {
  // Every call carries the key it was made with, so the test can see which pooled key answered.
  const seen = []
  const groq = {
    id: 'groq',
    label: 'groq',
    models: ['g1'],
    keyFromEnv: () => '',
    isConfigured: () => false,
    async call(input, apiKey) {
      seen.push(apiKey)
      if (apiKey === 'k1') throw new AiError('rate_limit', 'groq rate_limit', 429, 90_000)
      if (apiKey === 'k2') throw new AiError('auth', 'groq auth', 401)
      return { content: `answered with ${apiKey}`, usage: { promptTokens: 1, completionTokens: 1 }, model: 'g1' }
    },
  }
  const outcomes = []
  const d = deps([groq], {})
  d.onKeyOutcome = async (keyId, outcome, detail) => void outcomes.push([keyId, outcome, detail.retryAfterMs ?? null])
  const pool = { provider: 'groq', keys: [{ id: 'id1', key: 'k1' }, { id: 'id2', key: 'k2' }, { id: 'id3', key: 'k3' }] }
  const out = await runGateway(req({ userKeys: pool }), d)
  assert.equal(out.ok, true)
  assert.equal(out.result.content, 'answered with k3')
  assert.deepEqual(seen, ['k1', 'k2', 'k3'], 'no retry on the rate-limited key: the next key of the pool is tried at once')
  assert.deepEqual(outcomes, [['id1', 'rate_limit', 90_000], ['id2', 'auth', null], ['id3', 'ok', null]])
  assert.equal(d.sleeps.length, 0, 'switching keys replaces the backoff wait')
  assert.deepEqual(out.result.attempts.map((x) => `${x.errorKind ?? 'ok'}`), ['rate_limit', 'auth', 'ok'])

  // Sensitive requests keep every pooled key of the learner's provider but never add a platform provider.
  const platform = scripted('gemini', [])
  const cands = resolveCandidates(req({ feature: 'resume.insights', sensitivity: 'sensitive', userKeys: pool }), deps([groq, platform]))
  assert.deepEqual(cands.map((c) => `${c.adapter.id}:${c.keyId}`), ['groq:id1', 'groq:id2', 'groq:id3'])
  // Normal requests: the pool first, then platform providers.
  const cands2 = resolveCandidates(req({ userKeys: pool }), deps([groq, platform]))
  assert.deepEqual(cands2.map((c) => `${c.adapter.id}:${c.own}`), ['groq:true', 'groq:true', 'groq:true', 'gemini:false'])
  // A single legacy userKey still works as a pool of one.
  const cands3 = resolveCandidates(req({ userKey: { provider: 'gemini', key: 'own' } }), deps([groq, platform]))
  assert.deepEqual(cands3.map((c) => `${c.adapter.id}:${c.own}:${c.keyId ?? '-'}`), ['gemini:true:-'], 'the platform key of the same provider is not tried after the learner key, as before')
})

test('adapters build correct provider requests and classify provider errors (no network)', async () => {
  const seen = []
  const fetchImpl = async (url, init) => {
    seen.push({ url, init })
    if (url.includes('generativelanguage')) return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: 'gemini says hi' }] } }], usageMetadata: { promptTokenCount: 5, candidatesTokenCount: 2 } }), { status: 200 })
    if (url.includes('mistral')) return new Response('rate limited', { status: 429, headers: { 'retry-after': '3' } })
    if (url.includes('openrouter')) return new Response('bad key', { status: 401 })
    return new Response(JSON.stringify({ choices: [{ message: { content: 'groq says hi' } }], usage: { prompt_tokens: 4, completion_tokens: 1 }, model: 'llama-x' }), { status: 200 })
  }
  const input = { model: 'gemini-2.0-flash', messages: [{ role: 'system', content: 'be brief' }, { role: 'user', content: 'hi' }, { role: 'assistant', content: 'hello' }, { role: 'user', content: 'again' }], temperature: 0.2, json: true, maxTokens: 100, signal: new AbortController().signal, fetchImpl }
  const g = await adapters.geminiAdapter.call(input, 'AIza-test')
  assert.equal(g.content, 'gemini says hi')
  const gemBody = JSON.parse(seen[0].init.body)
  assert.equal(gemBody.systemInstruction.parts[0].text, 'be brief')
  assert.deepEqual(gemBody.contents.map((c) => c.role), ['user', 'model', 'user'])
  assert.equal(gemBody.generationConfig.responseMimeType, 'application/json')
  assert.equal(seen[0].init.headers['x-goog-api-key'], 'AIza-test')
  const q = await adapters.groqAdapter.call({ ...input, model: 'llama-3.3-70b-versatile' }, 'gsk_test')
  assert.equal(q.content, 'groq says hi')
  const groqBody = JSON.parse(seen[1].init.body)
  assert.equal(groqBody.response_format.type, 'json_object')
  assert.equal(seen[1].init.headers.Authorization, 'Bearer gsk_test')
  await assert.rejects(adapters.mistralAdapter.call({ ...input, model: 'mistral-small-latest' }, 'k'), (e) => e.kind === 'rate_limit' && e.status === 429)
  await assert.rejects(adapters.openRouterAdapter.call({ ...input, model: 'm' }, 'k'), (e) => e.kind === 'auth')
  assert.equal(adapters.fixtureAdapter.isConfigured(), true, 'fixture enabled by AI_FIXTURE outside production')
  adapters.fixtureScript.steps.push({ kind: 'error', error: 'server' })
  await assert.rejects(adapters.fixtureAdapter.call(input, 'fixture'), (e) => e.kind === 'server')
  const fx = await adapters.fixtureAdapter.call({ ...input, json: false, messages: [{ role: 'user', content: 'ping' }] }, 'fixture')
  assert.match(fx.content, /Fixture response to: ping/)
})

test('validators keep AI output subordinate to the deterministic facts', () => {
  assert.equal(v.validateFollowUp('Could you walk me through where you used indexing in production?'), 'Could you walk me through where you used indexing in production?')
  assert.equal(v.validateFollowUp('You would definitely be hired for this.'), null)
  assert.equal(v.validateFollowUp('Tell me more.'), null, 'must be a question')
  assert.equal(v.validateCoachSummary('Focus on naming trade-offs when you explain caching, and bring one concrete production example for each behavioural answer. Practise the missed concepts before the next attempt.'), 'Focus on naming trade-offs when you explain caching, and bring one concrete production example for each behavioural answer. Practise the missed concepts before the next attempt.')
  assert.equal(v.validateCoachSummary('You have an 80% chance of getting hired if you keep this up, honestly.'), null)
  assert.deepEqual(v.validateInsights({ insights: ['Lead with your Spring Boot API work: it maps directly to the required stack.', 'Consider learning Rust.'] }, ['Spring Boot', 'Java']), ['Lead with your Spring Boot API work: it maps directly to the required stack.'])
  assert.equal(v.validateInsights({ insights: ['Something generic and unrelated to any known skill.'] }, ['Java']), null)
  const original = 'Hi [Name], I am applying for the Backend Engineer role at Acme and have 3 years of Java experience. Thank you.'
  assert.equal(v.validateRefinedDraft('Hi [Name], I am applying for the Backend Engineer role at Acme with 3 years of Java experience. Thank you for your time.', original, ['[Name]']).startsWith('Hi [Name]'), true)
  assert.equal(v.validateRefinedDraft('Hi there, I am applying for the Backend Engineer role at Acme with 3 years of Java experience.', original, ['[Name]']), null, 'placeholder removed')
  assert.equal(v.validateRefinedDraft('Hi [Name], I am applying for the Backend Engineer role at Acme with 5 years of Java experience. Thank you.', original, ['[Name]']), null, 'new number invented')
  assert.equal(v.validateRefinedDraft('Hi [Name], as discussed when we met, I am applying for the Backend Engineer role at Acme with 3 years of Java experience. Thank you.', original, ['[Name]']), null, 'invented relationship')
})

test('a retired model falls through to the provider\'s next model, is remembered, and a bad request is not mistaken for one', async () => {
  resetModelHealth()
  const gone = { kind: 'error', error: 'validation' }
  const retired = (id, models, steps) => {
    const a = scripted(id, steps, models)
    const call = a.call.bind(a)
    // Scripted errors carry "<id> <kind>" as the message; a retired model's message comes from classify().
    a.call = async (input) => {
      if (steps[0] === gone) {
        steps.shift()
        a.calls.push(input)
        throw new AiError('validation', `model unavailable: The model ${input.model} has been decommissioned`, 400)
      }
      return call(input)
    }
    return a
  }
  const groq = retired('groq', ['old-model', 'new-model'], [gone, { kind: 'ok', content: 'new model answered' }])
  const d = deps([groq])
  const out = await runGateway(req(), d)
  assert.equal(out.ok, true)
  assert.equal(out.result.content, 'new model answered')
  assert.deepEqual(groq.calls.map((c) => c.model), ['old-model', 'new-model'])
  // The next request goes straight to the model that works.
  const again = await runGateway(req(), d)
  assert.equal(again.ok, true)
  assert.deepEqual(groq.calls.map((c) => c.model), ['old-model', 'new-model', 'new-model'])
  assert.equal(resolveCandidates(req(), d)[0].model, 'new-model')

  // Every model of a provider retired: the next provider answers.
  resetModelHealth()
  const dead = retired('groq', ['a', 'b'], [gone, gone])
  const backup = scripted('openai', [{ kind: 'ok', content: 'backup answered' }])
  const out2 = await runGateway(req(), deps([dead, backup]))
  assert.equal(out2.result.provider, 'openai')
  assert.deepEqual(dead.calls.map((c) => c.model), ['a', 'b'])

  // Real provider responses are classified: retired or unknown models, but not an over-long prompt.
  const respond = (status, body) => async () => new Response(body, { status })
  const call = (fetchImpl) => adapters.openAiAdapter.call({ model: 'gpt-4o-mini', messages: [{ role: 'user', content: 'hi' }], temperature: 0, json: false, maxTokens: 10, signal: new AbortController().signal, fetchImpl }, 'k')
  await assert.rejects(call(respond(404, '{"error":{"message":"The model `gpt-4o-mini` does not exist or you do not have access to it.","code":"model_not_found"}}')), (e) => /^model unavailable/.test(e.message))
  await assert.rejects(call(respond(400, '{"error":{"message":"The model `llama-3.1-8b-instant` has been decommissioned and is no longer supported.","code":"model_decommissioned"}}')), (e) => /^model unavailable/.test(e.message))
  await assert.rejects(call(respond(400, '{"error":{"message":"This model\'s maximum context length is 128000 tokens.","code":"context_length_exceeded"}}')), (e) => !/^model unavailable/.test(e.message))
  resetModelHealth()
})

test('every built-in provider lists current models first', () => {
  assert.equal(adapters.geminiAdapter.models.includes('gemini-2.0-flash'), false, 'gemini-2.0-flash was shut down on 2026-06-01')
  assert.equal(adapters.openAiAdapter.models[0] === 'gpt-4o-mini', false, 'gpt-4o-mini shuts down on 2027-01-14')
  assert.equal(adapters.groqAdapter.models[0], 'openai/gpt-oss-120b')
})

test('Groq JSON mode refusing the model\'s output: the reply is repaired, or asked for again without JSON mode', async () => {
  resetModelHealth()
  process.env.GROQ_API_KEY = 'gsk_test'
  // What Groq answers when the model's JSON is invalid; here a SQL block inside "say" with raw line breaks.
  const generation = '{"say": "Here is the table:\n```sql\nSELECT region, SUM(amount)\nFROM orders\nGROUP BY region;\n```\nWhat would you check first?", "stage": "question", "question": 2, "note": ""}'
  const refused = (failed) => new Response(JSON.stringify({ error: { message: "Failed to generate JSON. Please adjust your prompt. See 'failed_generation' for more details.", type: 'invalid_request_error', code: 'json_validate_failed', failed_generation: failed } }), { status: 400 })
  const ok = (content) => new Response(JSON.stringify({ choices: [{ message: { content } }], usage: { prompt_tokens: 9, completion_tokens: 4 }, model: 'openai/gpt-oss-120b' }), { status: 200 })

  // 1. A refusal whose output only needs its line breaks escaped is used as the answer, with no second call.
  const bodies = []
  const repaired = await runGateway(req({ json: true }), deps([adapters.groqAdapter], { fetchImpl: async (_url, init) => (bodies.push(JSON.parse(init.body)), refused(generation)) }))
  assert.equal(repaired.ok, true)
  assert.equal(bodies.length, 1)
  assert.equal(repaired.result.data.stage, 'question')
  assert.match(repaired.result.data.say, /GROUP BY region;\n```/)
  assert.deepEqual(JSON.parse(repaired.result.content), repaired.result.data, 'content is clean JSON the client can parse')

  // 2. A refusal that cannot be repaired (cut off) is asked again without JSON mode, with the nudge and a larger budget;
  //    a plain reply with the object in a fence and raw line breaks is read and returned as clean JSON.
  const seen = []
  const steps = [refused('{"say": "Here is the ta'), ok('Sure.\n```json\n' + generation + '\n```')]
  const retried = await runGateway(req({ json: true, maxTokens: 1200 }), deps([adapters.groqAdapter], { fetchImpl: async (_url, init) => (seen.push(JSON.parse(init.body)), steps.shift()) }))
  assert.equal(retried.ok, true, JSON.stringify(retried.error ?? {}))
  assert.equal(seen.length, 2)
  assert.equal(seen[0].response_format?.type, 'json_object')
  assert.equal(seen[1].response_format, undefined, 'the retry drops JSON mode')
  assert.equal(seen[1].max_tokens, 2400)
  assert.match(seen[1].messages.at(-1).content, /valid JSON object/)
  assert.equal(JSON.parse(retried.result.content).question, 2)
  assert.deepEqual(retried.result.attempts.map((a) => a.errorKind ?? 'ok'), ['malformed', 'ok'])

  // 3. Refused twice: a clean failure the learner can retry, not "provider unavailable".
  const twice = await runGateway(req({ json: true }), deps([adapters.groqAdapter], { fetchImpl: async () => refused('{"say": "cut') }))
  assert.equal(twice.ok, false)
  assert.equal(twice.error.kind, 'malformed')

  // The refusal is classified as a bad reply even when the quoted output mentions a model.
  const quoted = refused('{"say": "Which model is not supported by your pipeline, and why')
  await assert.rejects(adapters.groqAdapter.call({ model: 'openai/gpt-oss-120b', messages: [{ role: 'user', content: 'hi' }], temperature: 0, json: false, maxTokens: 10, signal: new AbortController().signal, fetchImpl: async () => quoted }, 'k'), (e) => e.kind === 'malformed')

  // Line breaks inside strings are repaired; structure outside strings is left alone.
  assert.deepEqual(extractJsonObject('{"a": "x\ny",\n"b": 1}'), { a: 'x\ny', b: 1 })
  assert.equal(extractJsonObject('{"a": "x"'), null)
  delete process.env.GROQ_API_KEY
  resetModelHealth()
})
