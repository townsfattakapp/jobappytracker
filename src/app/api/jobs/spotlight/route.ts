import { NextResponse } from 'next/server'
import { errorResponse } from '../../../../lib/server/apiErrors'
import { resolveAccess } from '../../../../lib/server/entitlements'
import { spotlightCompanies } from '../../../../lib/server/jobs'

export const dynamic = 'force-dynamic'

let cache: { at: number; value: Awaited<ReturnType<typeof spotlightCompanies>> } | null = null
const TTL_MS = 5 * 60_000

/** Public: well-known companies with live openings (titles and places only), for the home page and the learner's Home. */
export async function GET() {
  try {
    const access = await resolveAccess()
    if (!access.config.flags.jobsModule) return NextResponse.json({ companies: [], openings: 0, hiringCompanies: 0 })
    if (!access.can('jobs.discovery')) return NextResponse.json({ error: 'Job discovery is not available on this account.', code: 'upgrade' }, { status: 402 })
    if (!cache || Date.now() - cache.at > TTL_MS) cache = { at: Date.now(), value: await spotlightCompanies(8, 2) }
    return NextResponse.json(cache.value, { headers: { 'cache-control': 'public, max-age=300, stale-while-revalidate=600' } })
  } catch (error) {
    return errorResponse(error, 'GET /api/jobs/spotlight')
  }
}
