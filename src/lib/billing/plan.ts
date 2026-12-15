/**
 * Paid access is sold as fixed-length passes (one payment, no auto-renew).
 * Prices are in rupees for display and paise for Razorpay.
 */
export interface Plan {
  id: 'quarter' | 'half' | 'year'
  name: string
  days: number
  priceInr: number
  /** List price shown struck through. */
  mrpInr: number
  badge?: string
}

export const PLANS: Plan[] = [
  { id: 'quarter', name: '90 days', days: 90, priceInr: 299, mrpInr: 499 },
  { id: 'half', name: '180 days', days: 180, priceInr: 599, mrpInr: 799, badge: 'Recommended' },
  { id: 'year', name: '1 year', days: 365, priceInr: 999, mrpInr: 1499, badge: 'Lowest per month' },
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

/** Who each pass suits. Passes differ only in length, so this is the only thing that varies between them. */
export const PLAN_FIT: Record<Plan['id'], string> = {
  quarter: 'Interviews coming up in the next few weeks',
  half: 'Switching jobs this year: enough time to prepare and interview',
  year: 'Steady practice across more than one hiring season',
}

export function planById(id: string | null | undefined): Plan | undefined {
  return PLANS.find((p) => p.id === id)
}

export function discountPercent(plan: Plan): number {
  return Math.round((1 - plan.priceInr / plan.mrpInr) * 100)
}

export function perMonth(plan: Plan): number {
  return Math.round(plan.priceInr / (plan.days / 30))
}

export function amountPaise(plan: Plan): number {
  return plan.priceInr * 100
}
