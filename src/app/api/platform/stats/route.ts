import { NextResponse } from 'next/server'
import { sql } from 'drizzle-orm'
import { db } from '../../../../lib/db'

export const dynamic = 'force-dynamic'

/**
 * Public, anonymous numbers for the home page. Every figure is read from the
 * database (nothing is typed in by hand): published openings, companies with
 * at least one opening, learner accounts, mock interview rounds completed,
 * offers learners have recorded in their own tracker, and referrals verified
 * employees have submitted. Synthetic test accounts on example.invalid are
 * excluded. Cached in memory for five minutes per instance. The page decides
 * which figures are large enough to show; it never rounds them up.
 */
interface Stats {
  openings: number
  companies: number
  indiaOpenings: number
  learners: number
  mockRounds: number
  offersRecorded: number
  referralsSubmitted: number
  updatedAt: string
}

let cache: { at: number; value: Stats } | null = null
const TTL_MS = 5 * 60_000

async function readStats(): Promise<Stats> {
  const rows = await db.execute<{ openings: number; companies: number; india: number; learners: number; mocks: number; offers: number; referrals: number }>(sql`
    with real_state as (
      select cs.payload from career_state cs join users u on u.id = cs."userId" where u.email not like '%@example.invalid'
    )
    select
      (select count(*)::int from jobs j join companies c on c.id = j."companyId" where j.status = 'published' and c.status = 'active' and (j."expiresAt" is null or j."expiresAt" > now())) as openings,
      (select count(distinct j."companyId")::int from jobs j join companies c on c.id = j."companyId" where j.status = 'published' and c.status = 'active' and (j."expiresAt" is null or j."expiresAt" > now())) as companies,
      (select count(*)::int from jobs j join companies c on c.id = j."companyId" where j.status = 'published' and c.status = 'active' and j.region = 'india' and (j."expiresAt" is null or j."expiresAt" > now())) as india,
      (select count(*)::int from users where email not like '%@example.invalid') as learners,
      (
        (select coalesce(sum(jsonb_array_length(payload->'mockInterviewSummaries')), 0)::int from real_state where jsonb_typeof(payload->'mockInterviewSummaries') = 'array')
        + (select count(*)::int from job_interview_sessions s join users u on u.id = s."userId" where s.status = 'completed' and u.email not like '%@example.invalid')
      ) as mocks,
      (select count(*)::int from real_state, jsonb_array_elements(case when jsonb_typeof(payload->'applications') = 'array' then payload->'applications' else '[]'::jsonb end) a where a->>'status' = 'Offer') as offers,
      (select count(*)::int from referral_requests r join users u on u.id = r."userId" where r."referralSubmittedAt" is not null and u.email not like '%@example.invalid') as referrals
  `)
  const r = (Array.isArray(rows) ? rows : (rows as { rows: unknown[] }).rows)[0] as { openings: number; companies: number; india: number; learners: number; mocks: number; offers: number; referrals: number }
  return { openings: Number(r.openings), companies: Number(r.companies), indiaOpenings: Number(r.india), learners: Number(r.learners), mockRounds: Number(r.mocks), offersRecorded: Number(r.offers), referralsSubmitted: Number(r.referrals), updatedAt: new Date().toISOString() }
}

export async function GET() {
  try {
    if (!cache || Date.now() - cache.at > TTL_MS) cache = { at: Date.now(), value: await readStats() }
    return NextResponse.json(cache.value, { headers: { 'cache-control': 'public, max-age=300, stale-while-revalidate=600' } })
  } catch {
    return NextResponse.json({ openings: null, companies: null, indiaOpenings: null, learners: null, mockRounds: null, offersRecorded: null, referralsSubmitted: null, updatedAt: null }, { status: 200 })
  }
}
