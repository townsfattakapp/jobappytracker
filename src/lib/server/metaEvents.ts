import { createHash } from 'node:crypto'
import { after } from 'next/server'
import { logEvent } from './log'

/**
 * Meta Conversions API: tells Meta, from the server, that an ad visitor signed
 * up or bought a pass, so campaigns can optimise for real sales. It is off
 * unless META_PIXEL_ID (or NEXT_PUBLIC_META_PIXEL_ID) and META_CAPI_TOKEN are
 * set, and it only sends for visitors who chose "Allow" on the ad-measurement
 * notice (the `prep_ads=yes` cookie). Events carry the same event_id the
 * browser pixel uses, so Meta counts each sign-up or purchase once.
 */

export const AD_CONSENT_COOKIE = 'prep_ads'
export const ATTRIBUTION_COOKIE = 'prep_src'

const GRAPH_VERSION = process.env.META_GRAPH_VERSION || 'v27.0'

export type MetaEventName = 'CompleteRegistration' | 'InitiateCheckout' | 'Purchase'

/** What the incoming request tells us about the visitor. Nothing here is sent unless they allowed it. */
export interface MetaRequestContext {
  consent: boolean
  ip?: string
  userAgent?: string
  fbp?: string
  fbc?: string
  url?: string
}

export interface MetaEvent {
  name: MetaEventName
  /** Shared with the browser pixel's eventID so Meta deduplicates the pair. */
  eventId: string
  email?: string | null
  userId?: string | null
  value?: number
  currency?: string
  context: MetaRequestContext
}

export function metaPixelId(): string {
  return (process.env.META_PIXEL_ID || process.env.NEXT_PUBLIC_META_PIXEL_ID || '').trim()
}

export function metaConfigured(): boolean {
  return Boolean(metaPixelId() && (process.env.META_CAPI_TOKEN || '').trim())
}

function readCookie(header: string | null, name: string): string | undefined {
  if (!header) return undefined
  for (const part of header.split(';')) {
    const [k, ...rest] = part.trim().split('=')
    if (k === name) return decodeURIComponent(rest.join('='))
  }
  return undefined
}

/** Reads consent, Meta's first-party cookies, IP and user agent from a request. */
export function contextFromRequest(req: Request | { headers?: Headers | Record<string, string | string[] | undefined> } | undefined): MetaRequestContext {
  const raw = req?.headers
  const get = (name: string): string | null => {
    if (!raw) return null
    if (typeof (raw as Headers).get === 'function') return (raw as Headers).get(name)
    const v = (raw as Record<string, string | string[] | undefined>)[name]
    return Array.isArray(v) ? v[0] ?? null : v ?? null
  }
  const cookie = get('cookie')
  const forwarded = get('x-forwarded-for')
  return {
    consent: readCookie(cookie, AD_CONSENT_COOKIE) === 'yes',
    ip: (forwarded ? forwarded.split(',')[0] : get('x-real-ip') || '')?.trim() || undefined,
    userAgent: get('user-agent') || undefined,
    fbp: readCookie(cookie, '_fbp'),
    fbc: readCookie(cookie, '_fbc'),
    url: get('referer') || undefined,
  }
}

/** Campaign the visitor last arrived from (set by the browser from utm_* parameters). */
export function attributionFromRequest(req: Request | undefined): Record<string, string> {
  const value = readCookie(req?.headers.get('cookie') ?? null, ATTRIBUTION_COOKIE)
  if (!value) return {}
  try {
    const parsed = JSON.parse(value) as Record<string, unknown>
    const out: Record<string, string> = {}
    for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
      const v = parsed[key]
      if (typeof v === 'string' && v.trim()) out[key] = v.trim().slice(0, 120)
    }
    return out
  } catch {
    return {}
  }
}

const sha256 = (value: string) => createHash('sha256').update(value).digest('hex')

/** The request body Meta expects. Exported for tests. */
export function buildPayload(event: MetaEvent, now = Date.now()) {
  const user_data: Record<string, string | string[]> = {}
  const email = event.email?.trim().toLowerCase()
  if (email) user_data.em = [sha256(email)]
  if (event.userId) user_data.external_id = [sha256(event.userId)]
  // IP, user agent and Meta's own cookies are sent as they are; Meta does not accept them hashed.
  if (event.context.ip) user_data.client_ip_address = event.context.ip
  if (event.context.userAgent) user_data.client_user_agent = event.context.userAgent
  if (event.context.fbp) user_data.fbp = event.context.fbp
  if (event.context.fbc) user_data.fbc = event.context.fbc
  const custom_data: Record<string, string | number> = {}
  if (typeof event.value === 'number') {
    custom_data.value = event.value
    custom_data.currency = (event.currency || 'INR').toUpperCase()
  }
  const site = process.env.NEXT_PUBLIC_SITE_URL || 'https://prep.evolw.in'
  const body: Record<string, unknown> = {
    data: [
      {
        event_name: event.name,
        event_time: Math.floor(now / 1000),
        event_id: event.eventId,
        action_source: 'website',
        event_source_url: event.context.url || site,
        user_data,
        ...(Object.keys(custom_data).length ? { custom_data } : {}),
      },
    ],
  }
  const testCode = (process.env.META_TEST_EVENT_CODE || '').trim()
  if (testCode) body.test_event_code = testCode
  return body
}

/** Sends one event now. Never throws; returns whether Meta accepted it. */
export async function sendMetaEvent(event: MetaEvent, fetchImpl: typeof fetch = fetch): Promise<boolean> {
  if (!metaConfigured() || !event.context.consent) return false
  const url = `https://graph.facebook.com/${GRAPH_VERSION}/${metaPixelId()}/events?access_token=${encodeURIComponent((process.env.META_CAPI_TOKEN || '').trim())}`
  try {
    const res = await fetchImpl(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildPayload(event)),
      signal: AbortSignal.timeout(4000),
    })
    if (!res.ok) {
      const text = await res.text().catch(() => '')
      logEvent('warn', 'meta.capi_rejected', { event: event.name, status: res.status, body: text.slice(0, 300) })
      return false
    }
    return true
  } catch (err) {
    logEvent('warn', 'meta.capi_failed', { event: event.name, reason: err instanceof Error ? err.message : String(err) })
    return false
  }
}

/**
 * Sends after the response has gone out, so a slow Meta never slows a sign-up
 * or checkout. Outside a request (scripts, tests) it simply runs in the background.
 */
export function queueMetaEvent(event: MetaEvent): void {
  if (!metaConfigured() || !event.context.consent) return
  const run = () => sendMetaEvent(event).then(() => undefined)
  try {
    after(run)
  } catch {
    void run()
  }
}
