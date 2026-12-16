'use client'

import { useEffect, useState } from 'react'
import { AD_CONSENT_EVENT, adConsent, setAdConsent, type AdConsent } from '../../lib/adTracking'

/** Shows the visitor's ad-measurement choice on the privacy page and lets them change it. */
export function AdChoiceControl() {
  const [consent, setConsent] = useState<AdConsent>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const sync = () => setConsent(adConsent())
    sync()
    setReady(true)
    window.addEventListener(AD_CONSENT_EVENT, sync)
    return () => window.removeEventListener(AD_CONSENT_EVENT, sync)
  }, [])

  if (!ready) return null
  const label = consent === 'yes' ? 'You allowed ad measurement on this browser.' : consent === 'no' ? 'You turned ad measurement off on this browser.' : 'You have not chosen yet, so ad measurement is off.'

  return (
    <div className="ad-choice" role="group" aria-label="Your ad measurement choice">
      <p aria-live="polite">{label}</p>
      <div className="ad-consent-actions">
        <button type="button" className="btn btn-ghost btn-sm" aria-pressed={consent === 'no'} onClick={() => setAdConsent('no')}>
          Turn it off
        </button>
        <button type="button" className="btn btn-ghost btn-sm" aria-pressed={consent === 'yes'} onClick={() => setAdConsent('yes')}>
          Allow it
        </button>
      </div>
    </div>
  )
}
