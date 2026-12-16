'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { AD_CONSENT_EVENT, adConsent, captureAttribution, pixelEnabled, setAdConsent, trackPixel, type AdConsent } from '../lib/adTracking'

/**
 * Remembers the campaign a visitor came from, asks once whether we may measure
 * ads with Meta's pixel, and records page views when they allow it. Shows
 * nothing when no pixel id is configured.
 */
export function AdMeasurement() {
  const pathname = usePathname()
  const [consent, setConsent] = useState<AdConsent>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    captureAttribution()
    const sync = () => setConsent(adConsent())
    sync()
    setReady(true)
    window.addEventListener(AD_CONSENT_EVENT, sync)
    return () => window.removeEventListener(AD_CONSENT_EVENT, sync)
  }, [])

  useEffect(() => {
    if (consent !== 'yes') return
    trackPixel('PageView')
    if (pathname === '/pricing') trackPixel('ViewContent', { content_name: 'Pricing' })
  }, [consent, pathname])

  if (!pixelEnabled() || !ready || consent !== null) return null

  return (
    <aside className="ad-consent" aria-label="Ad measurement choice">
      <p className="ad-consent-title">Can we see which ad brought you here?</p>
      <p className="ad-consent-text">
        If you allow it, Meta’s pixel records your visit. When you sign up or buy a pass, we also send Meta a scrambled (hashed) copy of your email so we know which ad worked. We never send your resume, code or interview answers.{' '}
        <a href="/privacy#ads">How this works</a>
      </p>
      <div className="ad-consent-actions">
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setAdConsent('no')}>
          No thanks
        </button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setAdConsent('yes')}>
          Allow
        </button>
      </div>
    </aside>
  )
}
