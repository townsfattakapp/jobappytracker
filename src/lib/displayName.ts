/**
 * The first name to greet someone by, or null when we only know their email.
 *
 * Accounts created without a name are given the email's local part as their
 * name (src/lib/auth.ts), so "rahul.k1998" or "ux_1797563796412" would end up
 * in a greeting. Greet without a name instead.
 */
export function greetingName(user: { name?: string | null; email?: string | null } | null | undefined): string | null {
  const name = user?.name?.trim()
  if (!name) return null
  const local = user?.email?.split('@')[0]?.trim().toLowerCase()
  if (local && name.toLowerCase() === local) return null
  const first = name.split(/\s+/)[0]
  return first || null
}
