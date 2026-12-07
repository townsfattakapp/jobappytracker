'use client'

import { Check, ShieldCheck } from 'lucide-react'
import { PLANS, type Plan } from '../lib/billing/plan'
import { CURRENCY_INFO, type Currency, type PricedPlan } from '../lib/billing/currency'
import { usePricing } from '../lib/billing/usePricing'

interface PlanCardsProps {
  /** Called with the chosen plan and its currency; when omitted, cards link to `href`. */
  onSelect?: (plan: Plan, currency: Currency) => void
  href?: string
  busyPlanId?: string | null
  disabled?: boolean
  compact?: boolean
  /** Highlight a specific pre-selected plan (e.g. from ?plan=half). */
  selectedPlanId?: string | null
  /** Label for the button; `priced` carries the formatted price in the visitor's currency. */
  ctaLabel?: (plan: Plan, priced: PricedPlan) => string
  /** Hide the currency switcher (it is shown once per page by default). */
  hideSwitcher?: boolean
}

const PLAN_DETAILS: Record<
  Plan['id'],
  { title: string; subtitle: string; tag: string; highlights: string[] }
> = {
  quarter: {
    title: 'Interview Sprint',
    subtitle: 'Focused preparation for an upcoming 1–3 month interview loop.',
    tag: '90-Day Pass',
    highlights: [
      'All 157 tracks & 6-language code runner',
      'Unlimited voice AI mocks & scorecards',
      'ATS resume surgery & 7-day war rooms',
    ],
  },
  half: {
    title: 'Career Switch',
    subtitle: 'Complete DSA, system design & target-company prep from end to end.',
    tag: 'Most Popular',
    highlights: [
      'Everything in Sprint for 6 full months',
      'Deep HLD/LLD diagram studio & reviews',
      'Priority job matching & Gmail sync',
    ],
  },
  year: {
    title: 'Annual Mastery',
    subtitle: 'Lowest monthly cost for year-round upskilling and multiple job switches.',
    tag: 'Lowest Monthly Rate',
    highlights: [
      'Full platform access for 365 days',
      'Cover multiple hiring seasons safely',
      'All upcoming tracks & drills included',
    ],
  },
}

/**
 * The three passes in the visitor's currency: the price paid, the regular
 * price struck through, the per-month equivalent and clear value framing.
 */
export default function PlanCards({
  onSelect,
  href = '/app',
  busyPlanId = null,
  disabled = false,
  compact = false,
  selectedPlanId = null,
  ctaLabel,
  hideSwitcher = false,
}: PlanCardsProps) {
  const { pricing, setCurrency } = usePricing()
  const featuredId = selectedPlanId ?? 'half'

  return (
    <div className={`plan-cards ${compact ? 'is-compact' : ''}`}>
      {!hideSwitcher && (
        <div className="plan-currency">
          <label>
            <span>Prices in</span>
            <select
              className="input-field"
              value={pricing.currency}
              onChange={(e) => void setCurrency(e.target.value as Currency)}
              aria-label="Currency"
            >
              {pricing.options.map((o) => (
                <option key={o.code} value={o.code}>
                  {o.code} · {CURRENCY_INFO[o.code].label}
                </option>
              ))}
            </select>
          </label>
          {pricing.currency !== 'INR' && (
            <span className="plan-currency-note">
              Charged in {pricing.currency} through Razorpay; the price shown is the exact price you pay.
            </span>
          )}
        </div>
      )}
      <div className={`plan-grid ${compact ? 'is-compact' : ''}`}>
        {PLANS.map((plan) => {
          const priced = pricing.plans.find((p) => p.id === plan.id) ?? pricing.plans[0]
          const label = ctaLabel ? ctaLabel(plan, priced) : `Get ${plan.name}`
          const busy = busyPlanId === plan.id
          const detail = PLAN_DETAILS[plan.id]
          const isPrimary = plan.id === featuredId
          const planHref = `${href}${href.includes('?') ? '&' : '?'}plan=${plan.id}`

          return (
            <div key={plan.id} className={`plan-card ${isPrimary ? 'is-featured' : ''}`}>
              {isPrimary && (
                <span className="plan-badge">
                  {selectedPlanId === plan.id ? 'Selected' : detail.tag}
                </span>
              )}
              <div className="plan-head-row">
                <div>
                  <p className="plan-name">{plan.name}</p>
                  <p className="plan-tier-title">{detail.title}</p>
                </div>
                {!isPrimary && <span className="plan-quiet-pill">{detail.tag}</span>}
              </div>
              {!compact && <p className="plan-subtitle">{detail.subtitle}</p>}
              <p className="plan-price">
                <span className="plan-amount">{priced.priceLabel}</span>
                <span className="plan-mrp" aria-label={`Regular price ${priced.regularLabel}`}>
                  {priced.regularLabel}
                </span>
              </p>
              <p className="plan-meta">
                {plan.days} days full access · ~{priced.perMonthLabel}/mo
              </p>
              {!compact && (
                <ul className="plan-perks">
                  {detail.highlights.map((h) => (
                    <li key={h}>
                      <Check size={14} aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
              {onSelect ? (
                <button
                  type="button"
                  className={`btn ${isPrimary ? 'btn-primary' : 'btn-ghost'} w-full mt-4`}
                  disabled={disabled || busy}
                  onClick={() => onSelect(plan, pricing.currency)}
                >
                  {busy ? 'Opening Razorpay checkout…' : label}
                </button>
              ) : (
                <a
                  href={planHref}
                  className={`btn ${isPrimary ? 'btn-primary' : 'btn-ghost'} w-full mt-4`}
                >
                  {label}
                </a>
              )}
              <p className="plan-fine">
                <ShieldCheck size={12} aria-hidden="true" />
                <span>One payment · no auto-renew · {pricing.methods}</span>
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
