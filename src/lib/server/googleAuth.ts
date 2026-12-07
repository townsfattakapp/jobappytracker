import { eq } from 'drizzle-orm'
import { db } from '../db'
import { platformSettings } from '../db/schema'
import { ValidationError } from '../jobs/normalize'
import { decryptSecret, encryptSecret } from './crypto'

export const GOOGLE_AUTH_SETTING_KEY = 'googleAuth'

interface StoredGoogleAuth {
  enabled: boolean
  clientId: string
  clientSecretEncrypted: string
}

export interface EffectiveGoogleAuth {
  enabled: boolean
  clientId: string
  clientSecret: string
  configured: boolean
  source: 'admin' | 'env' | 'none'
}

export interface AdminGoogleAuthView {
  enabled: boolean
  clientId: string
  hasClientSecret: boolean
  secretMask: string
  envConfigured: boolean
  source: 'admin' | 'env' | 'none'
}

export interface SaveGoogleAuthInput {
  enabled?: boolean
  clientId?: string
  clientSecret?: string
  clearSecret?: boolean
}

function envCredentials() {
  const clientId = (process.env.GOOGLE_CLIENT_ID || process.env.AUTH_GOOGLE_ID || '').trim()
  const clientSecret = (process.env.GOOGLE_CLIENT_SECRET || process.env.AUTH_GOOGLE_SECRET || '').trim()
  return { clientId, clientSecret }
}

function maskSecret(secret: string): string {
  const trimmed = secret.trim()
  if (!trimmed) return ''
  if (trimmed.length <= 8) return '••••••••'
  return `••••${trimmed.slice(-4)}`
}

function normalizeStored(value: unknown): StoredGoogleAuth | null {
  if (!value || typeof value !== 'object') return null
  const v = value as Record<string, unknown>
  return {
    enabled: typeof v.enabled === 'boolean' ? v.enabled : false,
    clientId: typeof v.clientId === 'string' ? v.clientId.trim() : '',
    clientSecretEncrypted: typeof v.clientSecretEncrypted === 'string' ? v.clientSecretEncrypted : '',
  }
}

async function readStoredRow(): Promise<StoredGoogleAuth | null> {
  try {
    const row = await db.query.platformSettings.findFirst({
      where: eq(platformSettings.key, GOOGLE_AUTH_SETTING_KEY),
    })
    return row ? normalizeStored(row.value) : null
  } catch {
    // Allow auth routes to stay operational before platform_settings is migrated.
    return null
  }
}

function safeDecrypt(encrypted: string): string {
  if (!encrypted) return ''
  try {
    return decryptSecret(encrypted).trim()
  } catch {
    return ''
  }
}

/** Resolves the effective Google OAuth configuration (Admin settings override env vars). */
export async function getEffectiveGoogleAuth(): Promise<EffectiveGoogleAuth> {
  const env = envCredentials()
  const stored = await readStoredRow()

  if (stored) {
    const clientId = stored.clientId || env.clientId
    const clientSecret = safeDecrypt(stored.clientSecretEncrypted) || env.clientSecret
    const configured = Boolean(clientId && clientSecret)
    const source: EffectiveGoogleAuth['source'] =
      stored.clientId || stored.clientSecretEncrypted
        ? 'admin'
        : env.clientId || env.clientSecret
          ? 'env'
          : 'none'
    return {
      enabled: stored.enabled && configured,
      clientId,
      clientSecret,
      configured,
      source,
    }
  }

  const configured = Boolean(env.clientId && env.clientSecret)
  return {
    enabled: configured,
    clientId: env.clientId,
    clientSecret: env.clientSecret,
    configured,
    source: configured ? 'env' : 'none',
  }
}

/** Safe, secret-redacted representation for `/admin/settings`. */
export async function getAdminGoogleAuthView(): Promise<AdminGoogleAuthView> {
  const env = envCredentials()
  const stored = await readStoredRow()
  const envConfigured = Boolean(env.clientId && env.clientSecret)

  if (stored) {
    const decryptedStoredSecret = safeDecrypt(stored.clientSecretEncrypted)
    const effectiveSecret = decryptedStoredSecret || env.clientSecret
    const source: AdminGoogleAuthView['source'] =
      stored.clientId || stored.clientSecretEncrypted
        ? 'admin'
        : envConfigured
          ? 'env'
          : 'none'
    return {
      enabled: stored.enabled,
      clientId: stored.clientId || env.clientId,
      hasClientSecret: Boolean(effectiveSecret),
      secretMask: maskSecret(effectiveSecret),
      envConfigured,
      source,
    }
  }

  return {
    enabled: envConfigured,
    clientId: env.clientId,
    hasClientSecret: Boolean(env.clientSecret),
    secretMask: maskSecret(env.clientSecret),
    envConfigured,
    source: envConfigured ? 'env' : 'none',
  }
}

/** Validates, encrypts, and stores Google OAuth settings in `platform_settings`. */
export async function saveAdminGoogleAuth(
  raw: unknown,
  updatedBy: string | null,
): Promise<{ view: AdminGoogleAuthView; auditAfter: Record<string, unknown> }> {
  if (!raw || typeof raw !== 'object') {
    throw new ValidationError('googleAuth must be an object')
  }
  const input = raw as SaveGoogleAuthInput
  const existing = await readStoredRow()
  const env = envCredentials()

  const enabled = typeof input.enabled === 'boolean' ? input.enabled : Boolean(existing?.enabled)
  const clientId =
    typeof input.clientId === 'string'
      ? input.clientId.trim()
      : (existing?.clientId ?? '')

  let clientSecretEncrypted = existing?.clientSecretEncrypted ?? ''
  if (input.clearSecret) {
    clientSecretEncrypted = ''
  } else if (typeof input.clientSecret === 'string' && input.clientSecret.trim()) {
    clientSecretEncrypted = encryptSecret(input.clientSecret.trim())
  }

  const effectiveClientId = clientId || env.clientId
  const effectiveSecret = safeDecrypt(clientSecretEncrypted) || env.clientSecret

  if (enabled && (!effectiveClientId || !effectiveSecret)) {
    throw new ValidationError('Google Client ID and Client Secret are required when Google Sign-In is enabled.')
  }

  const next: StoredGoogleAuth = {
    enabled,
    clientId,
    clientSecretEncrypted,
  }

  await db
    .insert(platformSettings)
    .values({ key: GOOGLE_AUTH_SETTING_KEY, value: next, updatedBy, updatedAt: new Date() })
    .onConflictDoUpdate({
      target: platformSettings.key,
      set: { value: next, updatedBy, updatedAt: new Date() },
    })

  const view = await getAdminGoogleAuthView()
  return {
    view,
    auditAfter: {
      enabled: next.enabled,
      clientId: next.clientId ? `${next.clientId.slice(0, 12)}…` : '',
      hasClientSecret: Boolean(next.clientSecretEncrypted),
    },
  }
}
