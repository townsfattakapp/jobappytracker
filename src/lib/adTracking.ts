/**
 * Browser side of ad measurement: the visitor's choice, the Meta pixel and the
 * campaign they arrived from. The pixel loads only when
 * NEXT_PUBLIC_META_PIXEL_ID is set and the visitor chose "Allow"; until then
 * every call here is a no-op. Server events (src/lib/server/metaEvents.ts) use
 * the same event ids, so Meta counts each sign-up or purchase once.
 */

export const AD_CONSENT_COOKIE = 'prep_ads'
export const ATTRIBUTION_COOKIE = 'prep_src'
export const AD_CONSENT_EVENT = 'prep:ad-consent'

const PIXEL_ID = (process.env.NEXT_PUBLIC_META_PIXEL_ID || '').trim()
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const

type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...args: unknown[]) => void; queue?: unknown[]; loaded?: boolean; version?: string; push?: unknown }

declare global {
  interface Window {
    fbq?: Fbq
    _fbq?: Fbq
  }
}

export const pixelEnabled = () => Boolean(PIXEL_ID)

function readCookie(name: string): string | undefined {
  if (typeof document === 'undefined') return undefined
  const hit = document.cookie.split('; ').find((c) => c.startsWith(`${name}=`))
  return hit ? decodeURIComponent(hit.slice(name.length + 1)) : undefined
}

function writeCookie(name: string, value: string, days: number) {
  const secure = location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${days * 86400}; Path=/; SameSite=Lax${secure}`
}

export type AdConsent = 'yes' | 'no' | null

export function adConsent(): AdConsent {
  const v = readCookie(AD_CONSENT_COOKIE)
  return v === 'yes' || v === 'no' ? v : null
}

/** Saves the visitor's choice for a year. "No" also clears Meta's cookies if they were set earlier. */
export function setAdConsent(value: 'yes' | 'no') {
  writeCookie(AD_CONSENT_COOKIE, value, 365)
  // A pixel already on the page stops at once, not at the next reload.
  if (window.fbq) window.fbq('consent', value === 'yes' ? 'grant' : 'revoke')
  if (value === 'no') {
    for (const name of ['_fbp', '_fbc']) document.cookie = `${name}=; Max-Age=0; Path=/`
  }
  window.dispatchEvent(new Event(AD_CONSENT_EVENT))
}

/** Forgets the choice so the notice shows again. */
export function resetAdConsent() {
  document.cookie = `${AD_CONSENT_COOKIE}=; Max-Age=0; Path=/`
  if (window.fbq) window.fbq('consent', 'revoke')
  window.dispatchEvent(new Event(AD_CONSENT_EVENT))
}

/**
 * Remembers which campaign brought the visitor (utm_* in the address), for 30
 * days, in a first-party cookie. It is not sent to Meta; it is copied onto the
 * Razorpay order so each payment shows the campaign it came from.
 */
export function captureAttribution() {
  if (typeof window === 'undefined') return
  const params = new URLSearchParams(window.location.search)
  const found: Record<string, string> = {}
  for (const key of UTM_KEYS) {
    const v = params.get(key)
    if (v) found[key] = v.slice(0, 120)
  }
  if (!Object.keys(found).length) return
  writeCookie(ATTRIBUTION_COOKIE, JSON.stringify({ ...found, at: new Date().toISOString().slice(0, 10) }), 30)
}

let loaded = false

/** Loads Meta's pixel script once, after consent. Safe to call repeatedly. */
export function loadPixel(): boolean {
  if (loaded) return true
  if (!PIXEL_ID || typeof window === 'undefined' || adConsent() !== 'yes') return false
  if (!window.fbq) {
    // Meta's standard loader, written out: a queue that the real script drains when it arrives.
    const n: Fbq = function (...args: unknown[]) {
      if (n.callMethod) n.callMethod(...args)
      else n.queue!.push(args)
    } as Fbq
    n.push = n
    n.loaded = true
    n.version = '2.0'
    n.queue = []
    window.fbq = n
    if (!window._fbq) window._fbq = n
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://connect.facebook.net/en_US/fbevents.js'
    document.head.appendChild(script)
  }
  window.fbq('init', PIXEL_ID)
  loaded = true
  return true
}

export type PixelEvent = 'PageView' | 'ViewContent' | 'CompleteRegistration' | 'InitiateCheckout' | 'Purchase'

/** Records an event if the pixel is on. `eventId` must match the server event's id for deduplication. */
export function trackPixel(name: PixelEvent, params?: Record<string, unknown>, eventId?: string) {
  if (adConsent() !== 'yes' || !loadPixel() || !window.fbq) return
  if (eventId) window.fbq('track', name, params || {}, { eventID: eventId })
  else window.fbq('track', name, params || {})
}
