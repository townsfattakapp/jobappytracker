import type { RevisionItem } from '../types'

const DAY = 24 * 60 * 60 * 1000
const MAX_INTERVAL_DAYS = 120
const START_EASE = 2.5
const MIN_EASE = 1.3

export interface AttemptForRevision {
  attemptId: string
  entityId: string
  entityType: RevisionItem['entityType']
  topic: string
  outcome: 'Solved' | 'Solved with Hints' | 'Failed' | 'Needs Review'
  /** 1 (guessing) to 5 (could teach it). */
  confidence?: number
  /** When the attempt happened; defaults to now. */
  date?: string
}

/** Recall quality 0–5 (SM-2 scale) from how the attempt went and how sure the learner felt. */
export function recallQuality(outcome: AttemptForRevision['outcome'], confidence = 3): number {
  if (outcome === 'Failed') return 1
  if (outcome === 'Needs Review') return 2
  if (outcome === 'Solved with Hints') return 3
  return confidence >= 4 ? 5 : confidence === 3 ? 4 : 3
}

/**
 * Schedules the next review of a problem or exercise after an attempt, SM-2
 * style: a miss comes back tomorrow, a shaky solve in a couple of days, and
 * each confident solve pushes the next review further out (capped at 120
 * days). Saving the same attempt again (e.g. adding notes) re-scores it from
 * the state before that attempt rather than advancing twice.
 */
export function scheduleRevision(items: RevisionItem[], attempt: AttemptForRevision): RevisionItem[] {
  const id = `rev-${attempt.entityType}-${attempt.entityId}`
  const existing = items.find((r) => r.id === id || (r.entityType === attempt.entityType && r.entityId === attempt.entityId))
  const sameAttempt = existing?.attemptId === attempt.attemptId
  const prevInterval = sameAttempt ? (existing?.prevInterval ?? 0) : (existing?.interval ?? 0)
  const prevEase = sameAttempt ? (existing?.prevEase ?? START_EASE) : (existing?.easeFactor ?? START_EASE)
  const q = recallQuality(attempt.outcome, attempt.confidence)

  let interval: number
  let ease: number
  if (q < 3) {
    interval = 1
    ease = Math.max(MIN_EASE, prevEase - 0.2)
  } else {
    if (prevInterval <= 0) interval = q === 3 ? 2 : q === 4 ? 4 : 7
    else if (prevInterval === 1) interval = q === 3 ? 2 : 3
    else interval = Math.round(prevInterval * prevEase * (q === 3 ? 0.8 : 1))
    ease = Math.max(MIN_EASE, prevEase + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)))
  }
  interval = Math.min(MAX_INTERVAL_DAYS, Math.max(1, interval))

  const from = attempt.date ? new Date(attempt.date) : new Date()
  const due = new Date(from.getTime() + interval * DAY)
  due.setHours(0, 0, 0, 0)
  const next: RevisionItem = {
    id,
    entityId: attempt.entityId,
    entityType: attempt.entityType,
    topic: attempt.topic,
    dueDate: due.toISOString(),
    interval,
    easeFactor: Math.round(ease * 100) / 100,
    attemptId: attempt.attemptId,
    prevInterval,
    prevEase,
    lastOutcome: attempt.outcome,
  }
  return [next, ...items.filter((r) => r !== existing)]
}

/** Items due on or before the given day (local), soonest first. */
export function dueRevisions(items: RevisionItem[], today = new Date()): RevisionItem[] {
  const end = new Date(today)
  end.setHours(23, 59, 59, 999)
  return items.filter((r) => new Date(r.dueDate).getTime() <= end.getTime()).sort((a, b) => a.dueDate.localeCompare(b.dueDate))
}
