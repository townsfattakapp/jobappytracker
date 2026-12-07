import type { Metadata } from 'next'
import Link from 'next/link'
import PassPricing from '../../components/billing/PassPricing'
import BrandLogo from '../../components/BrandLogo'

import { PricingJsonLd } from '../../components/seo/JsonLd'

export const metadata: Metadata = {
  title: 'Pricing & Passes',
  description:
    'Simple, one-time passes for Prep by EVOLW. 90-day, 180-day, and 365-day access starting from ₹299. No recurring subscriptions or automatic debit.',
  alternates: {
    canonical: '/pricing',
  },
  openGraph: {
    title: 'Pricing & Passes · Prep by EVOLW',
    description:
      'Simple, one-time passes for Prep by EVOLW. 90-day, 180-day, and 365-day access starting from ₹299. No recurring subscriptions or automatic debit.',
    url: '/pricing',
    images: [{ url: '/screens/today.jpg', width: 1440, height: 900, alt: 'Prep by EVOLW Passes and Pricing' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pricing & Passes · Prep by EVOLW',
    description:
      'Simple, one-time passes for Prep by EVOLW. 90-day, 180-day, and 365-day access starting from ₹299. No recurring subscriptions.',
    images: ['/screens/today.jpg'],
  },
}

export const dynamic = 'force-dynamic'

export default function PricingPage() {
  return (
    <div className="pricing-page bg-background text-foreground">
      <PricingJsonLd />
      <header className="pricing-header">
        <Link href="/" aria-label="Prep by EVOLW home">
          <BrandLogo size={34} />
        </Link>
        <nav className="flex items-center gap-2">
          <Link href="/" className="btn btn-link btn-sm">
            Overview
          </Link>
          <Link href="/app" className="btn btn-primary btn-sm">
            Open Prep
          </Link>
        </nav>
      </header>
      <main className="pricing-main">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary mb-2">One-Time Passes · Zero Auto-Renew</p>
          <h1 className="pricing-title">Invest once. Prepare without recurring subscription traps.</h1>
          <p className="pricing-sub">
            The same three passes everywhere, priced in your currency (INR, USD, AED, GBP, or EUR) from ₹299 or $5.99 for 90 days. One payment via Razorpay, instant activation, and emailed receipts.
          </p>
        </div>
        <PassPricing />
      </main>
      <footer className="mt-16 pt-8 pb-12 border-t border-border/50 text-center text-xs text-muted-foreground">
        <div className="flex flex-wrap justify-center gap-6 mb-4">
          <Link href="/terms" className="hover:text-foreground underline">Terms of Service</Link>
          <Link href="/refund" className="hover:text-foreground underline">Refund Policy</Link>
          <Link href="/privacy" className="hover:text-foreground underline">Privacy Policy</Link>
          <Link href="/contact" className="hover:text-foreground underline">Support & Contact</Link>
          <Link href="/data-deletion" className="hover:text-foreground underline">Data Deletion</Link>
        </div>
        <p>All payments processed securely via Razorpay. One-time passes, no recurring auto-debit.</p>
      </footer>
    </div>
  )
}
