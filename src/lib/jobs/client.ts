import { api } from '../adminClient'
import type { Freshness } from './normalize'
import type { Relevance } from './relevance'
import type { JobDto, JobListFilters, LearnerJobPreferences } from './types'

/** Job as the learner API returns it: stored fields plus computed freshness and relevance. */
export type LearnerJob = JobDto & { freshness: Freshness; relevance: Relevance | null }

export interface JobListResponse {
  items: LearnerJob[]
  total: number
  page: number
  pageSize: number
  personalised: boolean
  /** Jobs the learner's hard preferences (region, work mode, employment type) filtered out. */
  hiddenByPreferences: number
  tier: string
  /** Free tier: how many published jobs exist beyond the cap (0 when uncapped). */
  beyondCap: number
  capped: boolean
}

export interface AnalysisResponse {
  job: JobDto
  preferences: LearnerJobPreferences | null
  usage: { used: number; limit: number }
}

export interface PlatformConfigResponse {
  flags: { jobsModule: boolean; adminPanel: boolean }
  /** Plan id (admin-managed). */
  tier: string
  plan: { id: string; displayName: string; isDefault: boolean }
  planSource: 'subscription' | 'legacy_pass' | 'allowlist' | 'default'
  accessEndsAt: string | null
  features: string[]
  limits: { jobFeed: number; analysesPerDay: number; [key: string]: number }
  disabledRoleFamilies: string[]
  signedIn: boolean
  canOpenAdmin: boolean
}

export function fetchJobs(filters: JobListFilters & { ranked?: boolean }): Promise<JobListResponse> {
  const q = new URLSearchParams()
  for (const [k, v] of Object.entries(filters)) {
    if (v === undefined || v === '' || v === null) continue
    if (k === 'ranked') q.set('ranked', v ? '1' : '0')
    else q.set(k, String(v))
  }
  return api<JobListResponse>(`/api/jobs?${q.toString()}`)
}

export interface HiringCompanyDto {
  id: string
  name: string
  slug: string
  website: string | null
  careersUrl: string | null
  logoUrl: string | null
  headquarters: string | null
  industry?: string | null
  indiaRelevance: string | null
  jobCount: number
}

export interface SpotlightOpeningDto {
  id: string
  title: string
  locationCity: string | null
  workMode: string
  region: string
  postedAt: string | null
}

export interface SpotlightCompanyDto extends HiringCompanyDto {
  openings: SpotlightOpeningDto[]
}

export interface SpotlightResponse {
  companies: SpotlightCompanyDto[]
  openings: number
  hiringCompanies: number
}

/** Well-known companies with live openings and their newest roles. Public: works signed out, for the home page. */
export async function fetchSpotlight(): Promise<SpotlightResponse> {
  const r = await fetch('/api/jobs/spotlight')
  if (!r.ok) return { companies: [], openings: 0, hiringCompanies: 0 }
  return (await r.json()) as SpotlightResponse
}

/** "Bengaluru · Hybrid", "Remote", or the city alone. */
export function openingPlace(o: { locationCity: string | null; workMode: string }): string {
  const mode = o.workMode === 'remote' ? 'Remote' : o.workMode === 'hybrid' ? 'Hybrid' : ''
  if (o.locationCity && mode && mode !== 'Remote') return `${o.locationCity} · ${mode}`
  return o.locationCity && mode !== 'Remote' ? o.locationCity : mode || o.locationCity || ''
}

export interface CompanyWithoutOpeningsDto {
  id: string
  name: string
  slug: string
  website: string | null
  careersUrl: string | null
  logoUrl: string | null
  headquarters: string | null
  industry?: string | null
  indiaRelevance?: string | null
  reason: 'no_feed' | 'no_matching_openings'
}

/** Companies with openings that match the given filters (company ignored), most openings first. */
export async function fetchHiringCompanies(filters: JobListFilters = {}, limit = 300): Promise<HiringCompanyDto[]> {
  const res = await fetchCompanyStrip(filters, limit, false)
  return res.companies
}

/** The strip's data: hiring companies for the filters and, when asked, the catalog companies with no opening at all. */
export async function fetchCompanyStrip(filters: JobListFilters = {}, limit = 300, withOthers = false): Promise<{ companies: HiringCompanyDto[]; others: CompanyWithoutOpeningsDto[] }> {
  const q = new URLSearchParams()
  for (const [k, v] of Object.entries(filters)) {
    if (v === undefined || v === '' || v === null || k === 'companyId' || k === 'page' || k === 'pageSize') continue
    q.set(k, String(v))
  }
  q.set('limit', String(limit))
  if (withOthers) q.set('others', '1')
  const res = await api<{ companies: HiringCompanyDto[]; others?: CompanyWithoutOpeningsDto[] }>(`/api/jobs/companies?${q.toString()}`)
  return { companies: res.companies, others: res.others ?? [] }
}

export function fetchJob(id: string): Promise<LearnerJob> {
  return api<LearnerJob>(`/api/jobs/${encodeURIComponent(id)}`)
}

export async function fetchPreferences(): Promise<LearnerJobPreferences | null> {
  const res = await api<{ preferences: LearnerJobPreferences | null }>('/api/jobs/preferences')
  return res.preferences
}

export async function savePreferences(prefs: LearnerJobPreferences): Promise<LearnerJobPreferences> {
  const res = await api<{ preferences: LearnerJobPreferences }>('/api/jobs/preferences', { method: 'PUT', json: prefs })
  return res.preferences
}

/** Counts one compatibility analysis against today's limit and returns the inputs for the report. */
export function requestAnalysis(jobId: string): Promise<AnalysisResponse> {
  return api<AnalysisResponse>(`/api/jobs/${encodeURIComponent(jobId)}/analysis`, { method: 'POST', json: {} })
}

export function fetchPlatformConfig(): Promise<PlatformConfigResponse> {
  return api<PlatformConfigResponse>('/api/platform/config')
}
