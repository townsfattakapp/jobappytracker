import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, Lock, X } from 'lucide-react'
import { FREE_VS_PASS, PLAN_FEATURES, PLAN_FIT, PLANS, planById, PRODUCT_NAME, type Plan } from '../lib/billing/plan'
import { CURRENCY_INFO, type Currency } from '../lib/billing/currency'
import { PAYMENT_CANCELLED, purchasePlan, type BillingState } from '../lib/billing/client'
import { usePricing } from '../lib/billing/usePricing'
import type { Entitlement } from '../lib/billing/entitlement'
import { COMMUNITY_DISCLAIMER, communityHiresFigure } from '../lib/communityProof'

/**
 * Why the pass picker opened, so its headline answers the question the learner
 * just had: a chosen pass from the pricing page, a page that needs a pass, or
 * today's free practice used up. Anything else gets the general headline.
 */
export type PaywallReason = 'checkout' | 'portals' | 'ai-limit'

interface PaywallProps {
  billing: BillingState
  reason?: PaywallReason | null
  email: string
  initialPlanId?: string | null
  onPurchased: (entitlement: Entitlement) => void
  onSignOut: () => void
  /** When set, the learner can keep using the free plan instead of paying now. */
  onContinueFree?: () => void
}

/**
 * The pass picker for signed-in accounts without an active pass. One decision
 * per screen: what you get on the left, which length on the right, one button.
 */
export default function Paywall({ billing, reason = null, email, initialPlanId = null, onPurchased, onSignOut, onContinueFree }: PaywallProps) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [planId, setPlanId] = useState<Plan['id']>(() => planById(initialPlanId)?.id ?? 'half')
  const { pricing, setCurrency } = usePricing()
  const payRef = useRef<HTMLButtonElement>(null)
  const lapsed = Boolean(billing.entitlement?.endsAt)
  const plan = planById(planId) ?? PLANS[1]
  const priced = pricing.plans.find((p) => p.id === plan.id) ?? pricing.plans[0]
  const chosen = planById(initialPlanId)
  const copy = lapsed
    ? { title: 'Your pass has ended', lede: 'Your plans, notes, code and interview history are all still here. Pick a pass to carry on where you left off.' }
    : reason === 'checkout' && chosen
      ? { title: 'One step to your pass', lede: `You picked ${chosen.name}. Pay once by UPI or card and everything below opens straight away. Your free account is ready either way.` }
      : reason === 'portals'
        ? { title: 'Company career pages come with a pass', lede: 'Apply on each company’s own career site, with every mock interview level and the full job feed alongside.' }
        : reason === 'ai-limit'
          ? { title: 'You’ve used today’s free practice', lede: 'Your free round comes back at 5:30 am IST. A pass lets you practise again right now, at any level and length.' }
          : { title: 'Practise every round, as often as you need', lede: 'Free gives you one short round a day. A pass opens everything below for as long as it lasts.' }

  useEffect(() => {
    payRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!onContinueFree) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !busy) onContinueFree()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onContinueFree, busy])

  const pay = async () => {
    setError(null)
    setBusy(true)
    try {
      onPurchased(await purchasePlan(plan.id, pricing.currency))
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Could not start the payment'
      if (message !== PAYMENT_CANCELLED) setError(message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="pw-backdrop" role="dialog" aria-modal="true" aria-labelledby="paywall-title">
      <div className={`pw-sheet${reason === 'checkout' && chosen && !lapsed ? ' is-checkout' : ''}`}>
        {onContinueFree && (
          <button type="button" className="pw-close" onClick={onContinueFree} aria-label="Close and keep using the free plan" disabled={busy}>
            <X size={18} aria-hidden="true" />
          </button>
        )}

        <header className="pw-head">
          <p className="pw-kicker">{PRODUCT_NAME}</p>
          <h2 id="paywall-title" className="pw-title">
            {copy.title}
          </h2>
          <p className="pw-lede">{copy.lede}</p>
        </header>

        <section className="pw-value" aria-label="What a pass includes">
          <table className="pw-compare">
            <caption className="sr-only">The free plan next to a pass</caption>
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">Feature</span>
                </th>
                <th scope="col">Free</th>
                <th scope="col">With a pass</th>
              </tr>
            </thead>
            <tbody>
              {FREE_VS_PASS.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td>{row.free}</td>
                  <td>
                    <Check size={14} aria-hidden="true" />
                    <span>{row.pass}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <details className="pw-more">
            <summary>Everything a pass includes</summary>
            <ul className="pw-features">
              {PLAN_FEATURES.map((feature) => (
                <li key={feature}>
                  <Check size={15} aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </details>
        </section>

        <section className="pw-choose" aria-label="Choose a pass">
          <fieldset className="pw-plans">
            <legend className="pw-legend">Choose how long</legend>
            {PLANS.map((p) => {
              const pp = pricing.plans.find((x) => x.id === p.id) ?? pricing.plans[0]
              const selected = p.id === planId
              return (
                <label key={p.id} className={`pw-plan ${selected ? 'is-selected' : ''}`}>
                  <input type="radio" name="pass" value={p.id} checked={selected} onChange={() => setPlanId(p.id)} disabled={busy} />
                  <span className="pw-plan-main">
                    <span className="pw-plan-name">
                      {p.name}
                      {p.badge && <span className="pw-plan-badge">{p.badge}</span>}
                    </span>
                    <span className="pw-plan-fit">{PLAN_FIT[p.id]}</span>
                  </span>
                  <span className="pw-plan-price">
                    <span className="pw-plan-amount">{pp.priceLabel}</span>
                    <span className="pw-plan-month">{pp.perMonthLabel}/mo</span>
                  </span>
                </label>
              )
            })}
          </fieldset>

          <button ref={payRef} type="button" className="btn btn-primary w-full pw-pay" disabled={busy || !billing.configured} onClick={() => void pay()}>
            <span>{busy ? 'Opening secure checkout…' : `Pay ${priced.priceLabel} for ${plan.name}`}</span>
            {!busy && <ArrowRight size={16} aria-hidden="true" />}
          </button>
          {!billing.configured && <p className="pw-warn">Payments are not set up on this deployment yet.</p>}
          {error && (
            <p className="pw-error" role="alert">
              {error}
            </p>
          )}

          <p className="pw-trust">
            <Lock size={12} aria-hidden="true" />
            <span>
              One payment by {pricing.methods}, through Razorpay. Access starts the moment it goes through, and the receipt comes by email. It never renews on its own.
            </span>
          </p>
          <p className="pw-community">
            From the team behind a community where {communityHiresFigure()} members have shared that they got hired. {COMMUNITY_DISCLAIMER}
          </p>
          <div className="pw-meta">
            <label className="pw-currency">
              <span className="sr-only">Currency</span>
              <select value={pricing.currency} onChange={(e) => void setCurrency(e.target.value as Currency)} disabled={busy}>
                {pricing.options.map((o) => (
                  <option key={o.code} value={o.code}>
                    {o.code} · {CURRENCY_INFO[o.code].label}
                  </option>
                ))}
              </select>
            </label>
            <a href="/refund" target="_blank" rel="noreferrer">
              Refund policy
            </a>
          </div>
        </section>

        <footer className="pw-foot">
          {onContinueFree ? (
            <button type="button" className="pw-link" onClick={onContinueFree} disabled={busy}>
              Not now, keep using the free plan
            </button>
          ) : (
            <span />
          )}
          <span className="pw-account">
            {email} ·{' '}
            <button type="button" className="pw-link" onClick={onSignOut} disabled={busy}>
              Sign out
            </button>
          </span>
        </footer>
      </div>
    </div>
  )
}
