import { useState } from 'react'
import { ArrowRight, Check, Lock } from 'lucide-react'
import { BrandMark } from './BrandLogo'
import PlanCards from './PlanCards'
import { PLAN_FEATURES, planById, PRODUCT_NAME, type Plan } from '../lib/billing/plan'
import { PAYMENT_CANCELLED, purchasePlan, type BillingState } from '../lib/billing/client'
import { usePricing } from '../lib/billing/usePricing'
import type { Entitlement } from '../lib/billing/entitlement'

interface PaywallProps {
  billing: BillingState
  email: string
  initialPlanId?: string | null
  onPurchased: (entitlement: Entitlement) => void
  onSignOut: () => void
  /** When set, the learner can keep using the free plan (job discovery and tracker) instead of paying now. */
  onContinueFree?: () => void
}

/** Full-screen gate for signed-in accounts without an active pass. */
export default function Paywall({ billing, email, initialPlanId = null, onPurchased, onSignOut, onContinueFree }: PaywallProps) {
  const [busy, setBusy] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const { pricing } = usePricing()
  const lapsed = Boolean(billing.entitlement?.endsAt)
  const preselectedPlan = planById(initialPlanId)
  const preselectedPrice = preselectedPlan ? pricing.plans.find((p) => p.id === preselectedPlan.id) : null

  const choose = async (plan: Plan, currency: string) => {
    setError(null)
    setBusy(plan.id)
    try {
      onPurchased(await purchasePlan(plan.id, currency))
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Could not start the payment'
      if (message !== PAYMENT_CANCELLED) setError(message)
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className="fixed inset-0 z-[110] bg-background/85 backdrop-blur-xl flex items-start sm:items-center justify-center p-4 overflow-y-auto" role="dialog" aria-modal="true" aria-labelledby="paywall-title">
      <div className="w-full max-w-3xl bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden my-auto">
        <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
        <div className="flex items-center gap-3 mb-4">
          <BrandMark size={40} />
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">{PRODUCT_NAME}</p>
            <h2 id="paywall-title" className="text-2xl font-display font-bold leading-tight">
              {lapsed ? 'Your pass has ended' : 'Activate your Prep Pro pass'}
            </h2>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mb-4">
          {lapsed
            ? 'All your roadmaps, notes, code attempts, and mock reports are preserved. Select a pass to pick up right where you left off.'
            : 'One payment for full access—less than a single mock interview elsewhere, with instant activation and zero auto-renewal.'}{' '}
          Signed in as <span className="font-semibold text-foreground">{email}</span>.
        </p>

        {preselectedPlan && preselectedPrice && (
          <div className="mb-5 p-4 rounded-xl border border-primary/40 bg-primary/10 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-primary">Selected Pass Ready</p>
              <p className="text-sm font-semibold text-foreground mt-0.5">
                {preselectedPlan.name} full access · {preselectedPrice.priceLabel} one-time ({pricing.methods})
              </p>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-sm inline-flex items-center gap-1.5"
              disabled={Boolean(busy) || !billing.configured}
              onClick={() => void choose(preselectedPlan, pricing.currency)}
            >
              <span>{busy === preselectedPlan.id ? 'Opening Razorpay…' : `Pay ${preselectedPrice.priceLabel} now`}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
        )}

        <PlanCards
          onSelect={(plan, currency) => void choose(plan, currency)}
          busyPlanId={busy}
          disabled={Boolean(busy) || !billing.configured}
          selectedPlanId={initialPlanId}
          ctaLabel={(plan, priced) => `Pay ${priced.priceLabel} · ${plan.name}`}
          compact
        />
        {!billing.configured && <p className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-sm">Payments for passes are not configured on this deployment.</p>}
        <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Lock size={12} aria-hidden="true" />
          <span>
            Instant activation via Razorpay ({pricing.methods}). Email receipt included, zero auto-renew.{' '}
            <a href="/pricing" className="underline hover:text-foreground">
              Compare Free vs. Pro
            </a>
            .
          </span>
        </p>
        {error && (
          <p className="mt-3 text-sm text-destructive" role="alert">
            {error}
          </p>
        )}

        <ul className="mt-6 grid gap-2 sm:grid-cols-2 text-sm">
          {PLAN_FEATURES.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <Check size={15} className="text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[11px] text-muted-foreground">
          Turnkey AI access is included out of the box with zero API key setup required (optional BYOK supported for custom models).
        </p>
        {onContinueFree && (
          <button type="button" onClick={onContinueFree} className="mt-4 w-full btn btn-ghost">
            Continue on the free plan: job discovery and application tracker
          </button>
        )}
        <button type="button" onClick={onSignOut} className="mt-4 w-full text-center text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors">
          Sign out
        </button>
      </div>
    </div>
  )
}
