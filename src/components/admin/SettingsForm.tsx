'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { api } from '../../lib/adminClient'
import type { FeatureFlags } from '../../lib/entitlements/features'
import { ROLE_CATEGORIES, type RoleFamilyConfig } from '../../lib/jobs/taxonomy'
import type { AdminGoogleAuthView } from '../../lib/server/googleAuth'

interface Props {
  flags: FeatureFlags
  roleFamilies: RoleFamilyConfig
  googleAuth: AdminGoogleAuthView
  canEdit: boolean
}

export default function SettingsForm({ flags, roleFamilies, googleAuth, canEdit }: Props) {
  const router = useRouter()
  const [draftFlags, setDraftFlags] = useState<FeatureFlags>(flags)
  const [draftFamilies, setDraftFamilies] = useState<RoleFamilyConfig>(roleFamilies)
  const [draftGoogle, setDraftGoogle] = useState<AdminGoogleAuthView>(googleAuth)
  const [googleSecretInput, setGoogleSecretInput] = useState('')
  const [clearGoogleSecret, setClearGoogleSecret] = useState(false)
  const [origin, setOrigin] = useState('')
  const [copiedUri, setCopiedUri] = useState(false)
  const [hintText, setHintText] = useState<Record<string, string>>(Object.fromEntries(ROLE_CATEGORIES.map((c) => [c.id, (roleFamilies.extraHints[c.id] || []).join(', ')])))
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') setOrigin(window.location.origin)
  }, [])

  const redirectUri = `${origin || 'https://your-domain.com'}/api/auth/callback/google`

  const toggleFamily = (id: string) => setDraftFamilies((f) => ({ ...f, disabled: f.disabled.includes(id) ? f.disabled.filter((x) => x !== id) : [...f.disabled, id] }))

  const copyRedirectUri = () => {
    navigator.clipboard?.writeText(redirectUri).then(() => {
      setCopiedUri(true)
      window.setTimeout(() => setCopiedUri(false), 1800)
    }).catch(() => undefined)
  }

  const save = async () => {
    setBusy(true)
    setMessage(null)
    try {
      const extraHints: Record<string, string[]> = {}
      for (const [id, text] of Object.entries(hintText)) {
        const list = text.split(',').map((s) => s.trim()).filter(Boolean)
        if (list.length) extraHints[id] = list
      }
      const result = await api<Props>('/api/admin/settings', {
        method: 'PUT',
        json: {
          flags: draftFlags,
          roleFamilies: { disabled: draftFamilies.disabled, extraHints },
          googleAuth: {
            enabled: draftGoogle.enabled,
            clientId: draftGoogle.clientId,
            clientSecret: googleSecretInput.trim() || undefined,
            clearSecret: clearGoogleSecret || undefined,
          },
        },
      })
      setDraftFlags(result.flags)
      setDraftFamilies(result.roleFamilies)
      if (result.googleAuth) setDraftGoogle(result.googleAuth)
      setGoogleSecretInput('')
      setClearGoogleSecret(false)
      setMessage({ kind: 'ok', text: 'Settings saved' })
      router.refresh()
    } catch (err) {
      setMessage({ kind: 'error', text: err instanceof Error ? err.message : 'Save failed' })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="admin-form">
      {message && (
        <div className={`admin-alert ${message.kind === 'ok' ? 'admin-alert-ok' : 'admin-alert-error'}`} role={message.kind === 'ok' ? 'status' : 'alert'}>
          {message.text}
        </div>
      )}

      <fieldset className="admin-fieldset" disabled={!canEdit}>
        <legend>Google Sign-In (OAuth 2.0)</legend>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <p className="admin-help m-0">
            Configure Google OAuth credentials right here without editing server env files. Stored encrypted at rest with AES-256-GCM.
          </p>
          <span
            className={`admin-pill ${
              draftGoogle.enabled && draftGoogle.clientId && (draftGoogle.hasClientSecret || googleSecretInput.trim())
                ? 'admin-pill-good'
                : draftGoogle.enabled
                  ? 'admin-pill-warn'
                  : 'admin-pill-neutral'
            }`}
          >
            {draftGoogle.enabled
              ? draftGoogle.clientId && (draftGoogle.hasClientSecret || googleSecretInput.trim())
                ? `Active (${draftGoogle.source === 'env' ? 'env fallback' : 'admin configured'})`
                : 'Needs credentials'
              : 'Disabled'}
          </span>
        </div>

        <label className="admin-check mb-4">
          <input
            type="checkbox"
            checked={draftGoogle.enabled}
            onChange={(e) => setDraftGoogle((g) => ({ ...g, enabled: e.target.checked }))}
          />
          <span>
            Enable &ldquo;Continue with Google&rdquo; on sign-in and sign-up screens
          </span>
        </label>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
              Google Client ID
            </span>
            <input
              type="text"
              className="input-field font-mono text-xs"
              value={draftGoogle.clientId}
              onChange={(e) => setDraftGoogle((g) => ({ ...g, clientId: e.target.value }))}
              placeholder="1234567890-abcdef.apps.googleusercontent.com"
              autoComplete="off"
            />
          </label>

          <div>
            <label className="block">
              <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                Google Client Secret
              </span>
              <input
                type="password"
                className="input-field font-mono text-xs"
                value={googleSecretInput}
                onChange={(e) => {
                  setGoogleSecretInput(e.target.value)
                  if (e.target.value) setClearGoogleSecret(false)
                }}
                placeholder={
                  draftGoogle.hasClientSecret
                    ? `Saved (${draftGoogle.secretMask}) — leave blank to keep`
                    : 'GOCSPX-...'
                }
                autoComplete="new-password"
              />
            </label>
            {draftGoogle.hasClientSecret && (
              <label className="admin-check mt-2 text-xs">
                <input
                  type="checkbox"
                  checked={clearGoogleSecret}
                  onChange={(e) => {
                    setClearGoogleSecret(e.target.checked)
                    if (e.target.checked) setGoogleSecretInput('')
                  }}
                />
                <span className="text-muted-foreground">
                  Remove stored secret{draftGoogle.envConfigured ? ' (reverts to env var)' : ''}
                </span>
              </label>
            )}
          </div>
        </div>

        <div className="mt-4 p-3 rounded-lg bg-muted/40 border border-border/60 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="min-w-0">
            <span className="font-semibold text-foreground block">Authorized Redirect URI (Google Cloud Console)</span>
            <code className="font-mono text-[11px] text-muted-foreground break-all">{redirectUri}</code>
          </div>
          <button type="button" className="btn btn-ghost btn-sm shrink-0" onClick={copyRedirectUri}>
            {copiedUri ? 'Copied' : 'Copy URI'}
          </button>
        </div>
      </fieldset>

      <fieldset className="admin-fieldset" disabled={!canEdit}>
        <legend>Feature flags</legend>
        <label className="admin-check">
          <input type="checkbox" checked={draftFlags.jobsModule} onChange={(e) => setDraftFlags((f) => ({ ...f, jobsModule: e.target.checked }))} />
          <span>
            Job discovery module <small className="text-muted-foreground">· hides the Jobs section for learners and stops the jobs API</small>
          </span>
        </label>
        <label className="admin-check">
          <input type="checkbox" checked={draftFlags.adminPanel} onChange={(e) => setDraftFlags((f) => ({ ...f, adminPanel: e.target.checked }))} />
          <span>
            Admin panel <small className="text-muted-foreground">· when off, only environment-bootstrapped admins can open it</small>
          </span>
        </label>
      </fieldset>

      <div className="admin-card">
        <div className="font-semibold">Plan entitlements and usage limits</div>
        <p className="admin-help">Every gate reads the learner's plan. Edit features, limits, prices and provider ids under <a className="underline" href="/admin/plans">Plans</a>.</p>
      </div>

      <fieldset className="admin-fieldset" disabled={!canEdit}>
        <legend>Role families</legend>
        <p className="admin-help">Switch a family off to stop ingesting and showing its jobs. Extra keywords (comma separated) map more titles to a family during ingestion.</p>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Family</th>
                <th>Enabled</th>
                <th>Extra title keywords</th>
              </tr>
            </thead>
            <tbody>
              {ROLE_CATEGORIES.map((c) => (
                <tr key={c.id}>
                  <td>
                    <div className="font-semibold">{c.label}</div>
                    <div className="text-xs text-muted-foreground">{c.hints.slice(0, 4).join(', ')}</div>
                  </td>
                  <td>
                    <input type="checkbox" aria-label={`${c.label} enabled`} checked={!draftFamilies.disabled.includes(c.id)} onChange={() => toggleFamily(c.id)} />
                  </td>
                  <td>
                    <input className="input-field" aria-label={`Extra keywords for ${c.label}`} value={hintText[c.id] || ''} onChange={(e) => setHintText((h) => ({ ...h, [c.id]: e.target.value }))} placeholder="e.g. quant developer" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </fieldset>

      {canEdit && (
        <div className="admin-form-footer">
          <button type="button" className="btn btn-primary" onClick={save} disabled={busy}>
            {busy ? 'Saving…' : 'Save settings'}
          </button>
        </div>
      )}
    </div>
  )
}
