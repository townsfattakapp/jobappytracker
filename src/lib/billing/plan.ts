/**
 * Paid access is sold as fixed-length passes (one payment, no auto-renew).
 * Prices are in rupees for display and paise for Razorpay.
 */
export interface Plan {
  id: 'quarter' | 'half' | 'year'
  name: string
  days: number
  priceInr: number
  badge?: string
}

export const PLANS: Plan[] = [
  { id: 'quarter', name: '90 days', days: 90, priceInr: 299 },
  { id: 'half', name: '180 days', days: 180, priceInr: 599, badge: 'Recommended' },
  { id: 'year', name: '1 year', days: 365, priceInr: 999, badge: 'Lowest per month' },
]

export const PRODUCT_NAME = 'Prep Pro'

/**
 * What every pass unlocks, in plain words. Every pass unlocks the same
 * features; passes differ only in length. Keep each line true of the product
 * (limits live in src/lib/entitlements/features.ts) — this list is shown on the
 * home page, /pricing and the in-app paywall.
 */
export const PLAN_FEATURES = [
  'Mock interviews at every level, 20 to 60 minutes, with a scorecard after each round',
  'Coding, system design, low-level design, behavioural and language rounds',
  'Run code in Java, Python, C++, Go, TypeScript and JavaScript',
  'Your resume checked against a real job description, with rewrite suggestions',
  'Every learning track, with a day-by-day plan, notes, quizzes and revision',
  'The full job feed with match reasons, prep plans and referral drafts',
  'AI is included. There is no API key to set up',
  'Your work syncs across every device',
]

/**
 * Free plan next to a pass, row by row, for the in-app pass picker. Keep each
 * cell true of the default limits in src/lib/entitlements/features.ts (free:
 * one Easy 20-minute round and one full coding submission a day, no resume-vs-job
 * analysis, the newest openings only).
 */
export const FREE_VS_PASS: { label: string; free: string; pass: string }[] = [
  { label: 'Mock interviews', free: 'One a day, Easy, 20 min', pass: 'Every level, up to 60 min' },
  { label: 'Coding problems', free: 'One full submission a day', pass: 'Every submission, all tests' },
  { label: 'Resume vs a job', free: 'Upload only', pass: 'Gaps and rewrites' },
  { label: 'Job openings', free: 'The newest few', pass: 'Full feed, ranked for you' },
]

/** Who each pass suits. Passes differ only in length, so this is the only thing that varies between them. */
export const PLAN_FIT: Record<Plan['id'], string> = {
  quarter: 'Interviews coming up in the next few weeks',
  half: 'Switching jobs this year: enough time to prepare and interview',
  year: 'Steady practice across more than one hiring season',
}

export function planById(id: string | null | undefined): Plan | undefined {
  return PLANS.find((p) => p.id === id)
}

export function perMonth(plan: Plan): number {
  return Math.round(plan.priceInr / (plan.days / 30))
}

export function amountPaise(plan: Plan): number {
  return plan.priceInr * 100
}
