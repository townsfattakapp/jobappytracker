'use client'

import { ShieldCheck } from 'lucide-react'
import { PLAN_FIT, PLANS, type Plan } from '../lib/billing/plan'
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

/**
 * The three passes in the visitor's currency. Every pass unlocks the same
 * features, so the cards compare only what differs: length, price, the
 * monthly equivalent and who the length suits.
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
          const isPrimary = plan.id === featuredId
          const planHref = `${href}${href.includes('?') ? '&' : '?'}plan=${plan.id}`
          const badge = selectedPlanId === plan.id ? 'Your choice' : plan.badge

          return (
            <div key={plan.id} className={`plan-card ${isPrimary ? 'is-featured' : ''}`}>
              <div className="plan-head-row">
                <p className="plan-tier-title">{plan.name}</p>
                {badge && <span className={isPrimary ? 'plan-badge' : 'plan-quiet-pill'}>{badge}</span>}
              </div>
              <p className="plan-price">
                <span className="plan-amount">{priced.priceLabel}</span>
                <span className="plan-mrp">
                  <span className="sr-only">Regular price </span>
                  {priced.regularLabel}
                </span>
              </p>
              <p className="plan-meta">About {priced.perMonthLabel} a month, paid once</p>
              {!compact && <p className="plan-subtitle">{PLAN_FIT[plan.id]}</p>}
              {onSelect ? (
                <button
                  type="button"
                  className={`btn ${isPrimary ? 'btn-primary' : 'btn-ghost'} w-full plan-cta`}
                  disabled={disabled || busy}
                  onClick={() => onSelect(plan, pricing.currency)}
                >
                  {busy ? 'Opening checkout…' : label}
                </button>
              ) : (
                <a href={planHref} className={`btn ${isPrimary ? 'btn-primary' : 'btn-ghost'} w-full plan-cta`}>
                  {label}
                </a>
              )}
            </div>
          )
        })}
      </div>
      <p className="plan-fine">
        <ShieldCheck size={13} aria-hidden="true" />
        <span>Each pass is one payment by {pricing.methods}. Nothing renews automatically, and every pass unlocks the same features.</span>
      </p>
    </div>
  )
}
