// System design review honesty: the starter scaffold earns nothing, the
// keyword checklist (no AI) can never pass, and an AI review cannot credit a
// section the learner did not write. Pure; the AI endpoint is stubbed.
import assert from 'node:assert/strict'
import test from 'node:test'
import { build } from 'esbuild'

await build({
  entryPoints: { blueprints: 'src/data/systemDesignBlueprints.ts' },
  outdir: 'scratch/design-review-tests',
  bundle: true,
  platform: 'node',
  format: 'esm',
  outExtension: { '.js': '.mjs' },
  logLevel: 'silent',
})

const { evaluateSystemDesign, getExerciseScaffold, defaultDiagramFor, authoredDesign } = await import('../scratch/design-review-tests/blueprints.mjs')

let ai = { available: false, reply: '' }
let lastPrompt = ''
globalThis.fetch = async (_url, init) => {
  if (!init || init.method === 'GET') return new Response(JSON.stringify({ available: ai.available }))
  lastPrompt = JSON.parse(init.body).messages.map((m) => m.content).join('\n')
  return new Response(JSON.stringify({ content: ai.reply }))
}
// getAiStatus caches for a minute; give each test a fresh module state.
const fresh = async () => {
  const mod = await import(`../scratch/design-review-tests/blueprints.mjs?${Math.random()}`)
  return mod
}

const EX = { exerciseId: 'sd-design-a-url-shortener', exerciseTitle: 'Design a URL Shortener', exerciseType: 'HLD' }
const scaffoldDraft = (ex) => {
  const s = getExerciseScaffold(ex.exerciseId, ex.exerciseTitle, ex.exerciseType)
  return { ...ex, requirements: s.requirements, architectureDiagram: s.architectureDiagram, dataModel: s.dataModel, apiDesign: s.apiDesign, bottlenecks: s.bottlenecks, code: s.code ?? '' }
}

test('an untouched scaffold scores 0 with or without AI', async () => {
  for (const available of [false, true]) {
    ai = { available, reply: '{}' }
    const { evaluateSystemDesign: evaluate } = await fresh()
    for (const ex of [EX, { exerciseId: 'sd-unknown-hld', exerciseTitle: 'Design X', exerciseType: 'HLD' }, { exerciseId: 'sd-unknown-lld', exerciseTitle: 'Parking Lot', exerciseType: 'LLD' }]) {
      const review = await evaluate(scaffoldDraft(ex))
      assert.equal(review.overallScore, 0, `${ex.exerciseId} (ai=${available})`)
      assert.equal(review.verdict, 'Needs Revision')
    }
  }
})

test('a blank canvas with only the default diagram scores 0', async () => {
  const review = await evaluateSystemDesign({ ...EX, requirements: '', architectureDiagram: defaultDiagramFor('HLD'), dataModel: '', apiDesign: '', bottlenecks: '', code: '' })
  assert.equal(review.overallScore, 0)
  assert.equal(authoredDesign({ ...EX, requirements: '', architectureDiagram: defaultDiagramFor('HLD'), dataModel: '', apiDesign: '', bottlenecks: '' }).wroteAnything, false)
})

test('the keyword checklist is labelled and can never pass, even when stuffed with keywords', async () => {
  ai = { available: false, reply: '' }
  const { evaluateSystemDesign: evaluate } = await fresh()
  const stuffed = {
    ...EX,
    requirements: 'Functional: users can shorten links. Non-functional: latency under 50 ms, 99.99% availability. 100M users, 4000 qps reads, 40 writes/s, 2 TB storage.',
    architectureDiagram: 'graph TD\n  C-->GW[Gateway]\n  GW-->S[Service]\n  S-->R[(Redis cache)]\n  S-->P[(Postgres db)]\n  S-->K[Kafka queue]',
    dataModel: 'Table urls: code varchar primary key, long_url text, created_at timestamp, index on owner. Postgres for ACID.',
    apiDesign: 'POST /api/v1/urls request {"url": "..."} response 201 {"code": "..."}; GET /{code} 302, 404 if missing, 429 when rate limited.',
    bottlenecks: 'SPOF: replicas and failover. Cache-aside with TTL and LRU eviction. Shard by consistent hashing. Trade-off: eventual consistency vs strong consistency.',
  }
  const review = await evaluate(stuffed)
  assert.equal(review.source, 'checklist')
  assert.notEqual(review.verdict, 'Pass')
  assert.ok(review.overallScore > 60, 'checklist still reports coverage')
  assert.match(review.executiveSummary, /keyword checklist/i)
})

test('scaffold lines are marked for the AI reviewer and an untouched section is forced to 0', async () => {
  const draft = scaffoldDraft(EX)
  draft.requirements += '\n- Custom aliases up to 16 characters; links expire after 5 years.'
  const reply = JSON.stringify({
    categories: ['scope', 'architecture', 'data_model', 'api_design', 'resiliency'].map((id) => ({ id, score: 18, feedback: `fb ${id}` })),
    executiveSummary: 'Summary.',
    strengths: ['s'],
    criticalGaps: ['g'],
    recommendations: ['r'],
  })
  ai = { available: true, reply }
  const { evaluateSystemDesign: evaluate } = await fresh()
  const review = await evaluate(draft)
  assert.equal(review.source, 'ai')
  assert.match(lastPrompt, /\[template\] /)
  assert.match(lastPrompt, /Only the starter template or the reference answer: the candidate wrote nothing of their own here/)
  const scope = review.categories.find((c) => c.id === 'scope')
  assert.equal(scope.score, 18)
  for (const c of review.categories.filter((c) => c.id !== 'scope')) assert.equal(c.score, 0, c.id)
  assert.equal(review.overallScore, 18)
  assert.equal(review.verdict, 'Needs Revision')
})

test('a broken AI reply falls back to the labelled checklist, never to a pass', async () => {
  ai = { available: true, reply: '{"fixture": true}' }
  const { evaluateSystemDesign: evaluate } = await fresh()
  const review = await evaluate({ ...EX, requirements: 'Functional: shorten. 100M users, 4000 qps.', architectureDiagram: defaultDiagramFor('HLD'), dataModel: '', apiDesign: '', bottlenecks: '' })
  assert.equal(review.source, 'checklist')
  assert.match(review.note, /did not answer/)
  assert.notEqual(review.verdict, 'Pass')
})

test('a pasted reference answer earns nothing, for every exercise that has one', async () => {
  const { systemDesignReferenceBlueprints: refs } = await fresh()
  const ids = Object.keys(refs)
  assert.ok(ids.length >= 19, `expected a reference for every exercise, got ${ids.length}`)
  for (const exerciseId of ids) {
    const r = refs[exerciseId]
    const type = r.code ? 'LLD' : 'HLD'
    const pasted = { exerciseId, exerciseTitle: r.title, exerciseType: type, requirements: '', architectureDiagram: r.architectureDiagram, dataModel: r.dataModel, apiDesign: r.apiDesign, bottlenecks: r.bottlenecksAndTradeoffs, code: r.code ?? '' }
    const authored = authoredDesign(pasted)
    assert.equal(authored.wroteAnything, false, `${exerciseId}: pasted reference counted as own work: ${JSON.stringify(Object.fromEntries(Object.entries(authored.own).filter(([, v]) => v)))}`.slice(0, 600))
    const review = await evaluateSystemDesign(pasted)
    assert.equal(review.overallScore, 0, exerciseId)
  }
})

test('own lines next to pasted reference lines are kept, and the reviewer sees which is which', async () => {
  ai = { available: true, reply: JSON.stringify({ categories: [{ id: 'data_model', score: 10, feedback: 'ok' }], executiveSummary: 's', strengths: [], criticalGaps: [], recommendations: [] }) }
  const { evaluateSystemDesign: evaluate, systemDesignReferenceBlueprints: refs, authoredDesign: authored } = await fresh()
  const r = refs['sd-design-a-rate-limiter']
  const draft = { exerciseId: 'sd-design-a-rate-limiter', exerciseTitle: 'Design a Rate Limiter', exerciseType: 'HLD', requirements: '', architectureDiagram: '', dataModel: `${r.dataModel}\nI keep a per-tenant override table cached for 30 seconds in each gateway.`, apiDesign: '', bottlenecks: '', code: '' }
  const a = authored(draft)
  assert.equal(a.own.dataModel, 'I keep a per-tenant override table cached for 30 seconds in each gateway.')
  assert.ok(a.copiedLines > 10)
  await evaluate(draft)
  assert.match(lastPrompt, /\[reference\] /)
  assert.match(lastPrompt, /copied from the model answer/)
})
