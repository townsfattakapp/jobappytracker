// Spaced repetition: attempts schedule the next review, misses come back
// tomorrow, confident solves move further out, and re-saving the same attempt
// does not advance the schedule twice. Pure; no database.
import assert from 'node:assert/strict'
import test from 'node:test'
import { build } from 'esbuild'

await build({
  entryPoints: { revision: 'src/lib/revision.ts' },
  outdir: 'scratch/revision-tests',
  bundle: true,
  platform: 'node',
  format: 'esm',
  outExtension: { '.js': '.mjs' },
  logLevel: 'silent',
})
const { scheduleRevision, dueRevisions } = await import('../scratch/revision-tests/revision.mjs')

const DAY = 86400000
const base = { entityId: 'dsa-two-sum', entityType: 'DSA', topic: 'Two Sum' }
const at = (iso) => new Date(iso)
const daysBetween = (a, b) => Math.round((at(b).setHours(0, 0, 0, 0) - at(a).setHours(0, 0, 0, 0)) / DAY)

test('a failed attempt comes back the next day', () => {
  const [item] = scheduleRevision([], { ...base, attemptId: 'a1', outcome: 'Failed', confidence: 2, date: '2026-12-10T10:00:00Z' })
  assert.equal(item.interval, 1)
  assert.equal(daysBetween('2026-12-10T10:00:00Z', item.dueDate), 1)
})

test('confident solves move further out each time, capped at 120 days', () => {
  let items = []
  const intervals = []
  let date = new Date('2026-01-01T09:00:00Z')
  for (let i = 0; i < 12; i++) {
    items = scheduleRevision(items, { ...base, attemptId: `a${i}`, outcome: 'Solved', confidence: 5, date: date.toISOString() })
    intervals.push(items[0].interval)
    date = new Date(items[0].dueDate)
  }
  for (let i = 1; i < intervals.length; i++) assert.ok(intervals[i] >= intervals[i - 1], `non-decreasing: ${intervals}`)
  assert.equal(intervals[0], 7)
  assert.equal(Math.max(...intervals), 120)
  assert.equal(items.length, 1, 'one item per problem')
})

test('a miss after a streak resets to one day and lowers ease', () => {
  let items = scheduleRevision([], { ...base, attemptId: 'a1', outcome: 'Solved', confidence: 4, date: '2026-01-01T09:00:00Z' })
  items = scheduleRevision(items, { ...base, attemptId: 'a2', outcome: 'Solved', confidence: 4, date: '2026-01-05T09:00:00Z' })
  const ease = items[0].easeFactor
  items = scheduleRevision(items, { ...base, attemptId: 'a3', outcome: 'Failed', confidence: 1, date: '2026-01-20T09:00:00Z' })
  assert.equal(items[0].interval, 1)
  assert.ok(items[0].easeFactor < ease)
})

test('re-saving the same attempt (adding notes) re-scores it instead of advancing twice', () => {
  let items = scheduleRevision([], { ...base, attemptId: 'a1', outcome: 'Solved', confidence: 5, date: '2026-01-01T09:00:00Z' })
  items = scheduleRevision(items, { ...base, attemptId: 'a2', outcome: 'Solved', confidence: 5, date: '2026-01-08T09:00:00Z' })
  const once = items[0]
  items = scheduleRevision(items, { ...base, attemptId: 'a2', outcome: 'Solved', confidence: 5, date: '2026-01-08T09:00:00Z' })
  assert.equal(items[0].interval, once.interval)
  assert.equal(items[0].dueDate, once.dueDate)
  // Changing the outcome of that same attempt re-scores from the state before it.
  items = scheduleRevision(items, { ...base, attemptId: 'a2', outcome: 'Failed', confidence: 1, date: '2026-01-08T09:00:00Z' })
  assert.equal(items[0].interval, 1)
})

test('due items include today and earlier, soonest first', () => {
  const items = [
    { id: 'x', entityId: 'p1', entityType: 'DSA', dueDate: '2026-03-05T00:00:00.000Z', interval: 1, easeFactor: 2.5 },
    { id: 'y', entityId: 'p2', entityType: 'DSA', dueDate: '2026-03-01T00:00:00.000Z', interval: 1, easeFactor: 2.5 },
    { id: 'z', entityId: 'p3', entityType: 'DSA', dueDate: '2026-04-01T00:00:00.000Z', interval: 1, easeFactor: 2.5 },
  ]
  const due = dueRevisions(items, new Date('2026-03-05T12:00:00'))
  assert.deepEqual(due.map((r) => r.id), ['y', 'x'])
})
