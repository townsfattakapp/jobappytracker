'use client'

import { ArrowRight, Check, Lock } from 'lucide-react'
import { usePricing } from '../lib/billing/usePricing'
import { PLANS } from '../lib/billing/plan'

interface ProUpgradeGateProps {
  title: string
  description: string
  highlights?: string[]
  onUpgrade?: () => void
  ctaLabel?: string
}

const DEFAULT_HIGHLIGHTS = [
  'Mock interviews at every level, 20 to 60 minutes, with a scorecard after each round',
  'Run code in Java, Python, C++, Go, TypeScript and JavaScript',
  'Your resume checked against a real job description, with rewrite suggestions',
]

/** High-intent contextual upgrade gate shown inside locked Pro tabs and tools. */
export default function ProUpgradeGate({
  title,
  description,
  highlights = DEFAULT_HIGHLIGHTS,
  onUpgrade,
  ctaLabel,
}: ProUpgradeGateProps) {
  const { pricing } = usePricing()
  const fromPrice = pricing.plans[0]?.priceLabel ?? `₹${PLANS[0].priceInr}`

  return (
    <div className="surface rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card to-card p-6 sm:p-8 shadow-sm">
      <div className="max-w-2xl space-y-4">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/15 border border-primary/25 text-primary text-[11px] font-bold uppercase tracking-wider">
          <Lock size={12} aria-hidden="true" />
          <span>Included with a pass</span>
        </div>

        <div>
          <h3 className="text-xl font-display font-bold text-foreground tracking-tight">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
            {description}
          </p>
        </div>

        <ul className="space-y-2 pt-1 text-sm text-foreground">
          {highlights.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Check size={15} className="text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          {onUpgrade && (
            <button
              type="button"
              onClick={onUpgrade}
              className="btn btn-primary inline-flex items-center gap-2"
            >
              <span>{ctaLabel ?? `See passes · from ${fromPrice}`}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          )}
          <span className="text-xs text-muted-foreground">
            One payment by UPI or card. Nothing renews on its own.
          </span>
        </div>
      </div>
    </div>
  )
}
