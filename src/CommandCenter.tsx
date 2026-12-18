import { useEffect, useMemo, useState } from 'react'
import { Check, FileText, Map as MapIcon, Mic, Sun, Target } from 'lucide-react'
import { api, ApiError } from './lib/adminClient'
import CompanyLogo from './components/jobs/CompanyLogo'
import { fetchSpotlight, openingPlace, type SpotlightResponse } from './lib/jobs/client'
import { dateKey } from './lib/learningPlan'
import type { DashboardData } from './lib/server/dashboard'
import type { ViewMode } from './Sidebar'
import type { AppUser } from './lib/cloudSync'
import type { Goal, JobApplication, KnowledgeWorkspace, MockInterviewSummary, OnboardingState, RevisionItem, RoadmapDay } from './types'
import { dueRevisions } from './lib/revision'
import { greetingName } from './lib/displayName'

interface Props {
  user: AppUser | null
  goals: Goal[]
  roadmap: RoadmapDay[]
  knowledgeWorkspaces: KnowledgeWorkspace[]
  applications: JobApplication[]
  revisionItems: RevisionItem[]
  mockInterviewSummaries: MockInterviewSummary[]
  onboarding: OnboardingState | null
  plan: { displayName: string; isDefault: boolean } | null
  features: string[]
  onNavigate: (view: ViewMode) => void
  onOpenJob: (jobId: string) => void
  /** Opens the problem or design exercise a due revision points at. */
  onOpenRevision?: (item: RevisionItem) => void
  onStartOnboarding: () => void
  onSignIn: () => void
  /** Views switched off by feature flags; their steps and cards are left out. */
  hiddenViews?: ViewMode[]
}

const START_HIDDEN_KEY = 'prep-start-hidden'

function readStartHidden(): boolean {
  try {
    return localStorage.getItem(START_HIDDEN_KEY) === '1'
  } catch {
    return false
  }
}

const ACTIVE = new Set(['Applied', 'Under Review', 'Assessment', 'Interview', 'HR Round', 'Offer'])

function Card({ id, title, children, action, empty }: { id: string; title: string; children?: React.ReactNode; action?: { label: string; onClick: () => void }; empty?: string }) {
  return (
    <section className="cc-card" aria-labelledby={`cc-${id}`}>
      <div className="cc-card-head">
        <h2 id={`cc-${id}`} className="cc-card-title">
          {title}
        </h2>
        {action && (
          <button type="button" className="btn btn-link btn-sm" onClick={action.onClick}>
            {action.label}
          </button>
        )}
      </div>
      {children ?? <p className="cc-empty">{empty}</p>}
    </section>
  )
}

/** Time-of-day greeting in the learner's own timezone. */
function greeting(now: Date = new Date()): string {
  const h = now.getHours()
  return h < 5 ? 'Hello' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
}

/**
 * Home: a first-time learner sees four plain steps that walk the whole product
 * (practise, resume, plan, jobs) with their progress; once those are done, or
 * hidden, the quick actions take their place. Below, only cards that have
 * something to say are shown: no wall of zeros. Every number comes from the
 * synced learning state or one server request; nothing is estimated.
 */
export default function CommandCenter({ user, goals, roadmap, knowledgeWorkspaces, applications, revisionItems, mockInterviewSummaries, onboarding, plan, onNavigate, onOpenJob, onOpenRevision, onStartOnboarding, onSignIn, hiddenViews = [] }: Props) {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(Boolean(user))
  const [error, setError] = useState<string | null>(null)
  const [startHidden, setStartHidden] = useState(readStartHidden)
  const [spotlight, setSpotlight] = useState<SpotlightResponse | null>(null)
  const today = dateKey()

  useEffect(() => {
    if (!user) {
      setLoading(false)
      return
    }
    let cancelled = false
    setLoading(true)
    api<{ dashboard: DashboardData }>('/api/dashboard')
      .then((r) => {
        if (!cancelled) setData(r.dashboard)
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof ApiError ? e.message : 'Could not load your dashboard')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [user])

  useEffect(() => {
    if (!user || hiddenViews.includes('jobs')) return
    let cancelled = false
    fetchSpotlight()
      .then((d) => {
        if (!cancelled) setSpotlight(d)
      })
      .catch(() => undefined)
    return () => {
      cancelled = true
    }
    // Runs once per account: hiddenViews is a fresh array each render and only matters on load.
  }, [user])

  const goal = goals.find((g) => g.status === 'Active') ?? goals[0] ?? null
  const goalDays = useMemo(() => (goal ? roadmap.filter((d) => d.goalId === goal.id) : roadmap), [goal, roadmap])
  const allTasks = useMemo(() => goalDays.flatMap((d) => d.tasks), [goalDays])
  const doneTasks = allTasks.filter((t) => t.status === 'Completed').length
  const todayTasks = useMemo(() => goalDays.filter((d) => d.date.slice(0, 10) === today).flatMap((d) => d.tasks), [goalDays, today])
  const upcoming = useMemo(() => goalDays.filter((d) => d.date.slice(0, 10) > today).flatMap((d) => d.tasks.filter((t) => t.status === 'Pending').map((t) => ({ ...t, date: d.date.slice(0, 10) }))).slice(0, 5), [goalDays, today])
  const goalTopicIds = useMemo(() => new Set(allTasks.map((t) => t.topicId).filter(Boolean)), [allTasks])
  const mastered = knowledgeWorkspaces.filter((w) => w.learningStatus === 'Mastered' && (goalTopicIds.size === 0 || goalTopicIds.has(w.topicId))).length
  const dueItems = dueRevisions(revisionItems)
  const notesDue = knowledgeWorkspaces.filter((w) => w.nextRevisionDate && w.nextRevisionDate.slice(0, 10) <= today).length
  const revisionDue = dueItems.length + notesDue
  const activeApps = applications.filter((a) => ACTIVE.has(a.status))
  const interviewing = applications.filter((a) => a.status === 'Interview' || a.status === 'HR Round')
  const upcomingRounds = applications.flatMap((a) => a.interviewRounds.filter((r) => r.date && r.date.slice(0, 10) >= today).map((r) => ({ ...r, company: a.company, role: a.role }))).sort((a, b) => (a.date ?? '').localeCompare(b.date ?? '')).slice(0, 3)
  const appFollowUps = applications.filter((a) => a.followUpDate && a.followUpDate.slice(0, 10) <= today && ACTIVE.has(a.status))
  const setupIncomplete = user && (!onboarding?.completedAt || onboarding.skippedSteps.includes('all'))
  const onFree = Boolean(plan?.isDefault)
  const mockCount = (data?.interviews.completed ?? 0) + mockInterviewSummaries.length
  const startedTopics = knowledgeWorkspaces.filter((w) => w.learningStatus !== 'Not Started').length
  const steps = [
    {
      id: 'mock',
      view: 'mock' as ViewMode,
      icon: Mic,
      title: 'Take a mock interview',
      body: '20 minutes with an AI interviewer who asks follow-ups. The scorecard shows exactly what to work on.',
      cta: onFree ? 'Start free round' : 'Pick a round',
      done: mockCount > 0,
    },
    {
      id: 'resume',
      view: 'resume' as ViewMode,
      icon: FileText,
      title: 'Add your resume',
      body: 'Upload it once. We compare it with real jobs and point out what is missing.',
      cta: 'Add resume',
      done: Boolean(data?.resume),
    },
    {
      id: 'plan',
      view: 'roadmap' as ViewMode,
      icon: MapIcon,
      title: 'Make a study plan',
      body: 'Tell us the role you want and the hours you have. You get a day-by-day plan.',
      cta: 'Make a plan',
      done: goals.length > 0,
    },
    {
      id: 'jobs',
      view: 'jobs' as ViewMode,
      icon: Target,
      title: 'Pick a job to aim for',
      body: 'Browse live openings and save the ones you like. Your prep can follow what they ask for.',
      cta: 'Browse jobs',
      done: applications.length > 0 || Boolean(data?.preparations.length) || Boolean(data?.preferencesSet),
    },
  ].filter((step) => !hiddenViews.includes(step.view))
  const doneCount = steps.filter((step) => step.done).length
  const nextStep = steps.find((step) => !step.done)
  const showStart = Boolean(nextStep) && !startHidden
  const hideStart = () => {
    setStartHidden(true)
    try {
      localStorage.setItem(START_HIDDEN_KEY, '1')
    } catch {
      /* Storage unavailable: hidden for this visit only. */
    }
  }

  if (!user) {
    return (
      <div className="cc-grid">
        <Card id="signin" title="Home">
          <p className="cc-text">Sign in to see your practice, your study plan, jobs that fit you and your applications in one place.</p>
          <button type="button" className="btn btn-primary mt-3" onClick={onSignIn}>
            Sign in
          </button>
        </Card>
      </div>
    )
  }

  return (
    <div className="cc-grid" role="region" aria-label="Home" aria-busy={loading}>
      <section className="cc-card cc-card-wide cc-launch" aria-labelledby="cc-hello">
        <div className="cc-hello">
          <div>
            <h1 id="cc-hello" className="cc-hello-title">
              {greeting()}
              {greetingName(user) ? `, ${greetingName(user)}` : ''}
            </h1>
            <p className="cc-hello-sub">
              {showStart
                ? doneCount === 0
                  ? 'Prep helps you practise interviews, fill the gaps and find the right job. These four steps show you how it all fits together.'
                  : `${doneCount} of ${steps.length} done. Next: ${nextStep!.title.toLowerCase()}.`
                : 'Where would you like to start?'}
            </p>
          </div>
          {showStart && (
            <div className="cc-progress" aria-label={`${doneCount} of ${steps.length} steps done`}>
              <span className="cc-progress-n">
                {doneCount}/{steps.length}
              </span>
              <span className="cc-progress-bar" aria-hidden="true">
                <span style={{ width: `${(doneCount / steps.length) * 100}%` }} />
              </span>
            </div>
          )}
        </div>

        {showStart ? (
          <>
            <ol className="cc-steps">
              {steps.map((step, i) => {
                const isNext = step === nextStep
                return (
                  <li key={step.id} className={`cc-step${step.done ? ' is-done' : ''}${isNext ? ' is-next' : ''}`}>
                    <span className="cc-step-mark" aria-hidden="true">
                      {step.done ? <Check size={15} strokeWidth={2.5} /> : i + 1}
                    </span>
                    <div className="cc-step-copy">
                      <h2 className="cc-step-title">
                        {step.title}
                        {step.done && <span className="sr-only"> (done)</span>}
                      </h2>
                      <p className="cc-step-body">{step.body}</p>
                    </div>
                    {step.done ? (
                      <button type="button" className="btn btn-link btn-sm cc-step-cta" onClick={() => onNavigate(step.view)}>
                        Open
                      </button>
                    ) : (
                      <button type="button" className={`btn btn-sm cc-step-cta ${isNext ? 'btn-primary' : 'btn-ghost'}`} onClick={() => onNavigate(step.view)}>
                        {step.cta}
                      </button>
                    )}
                  </li>
                )
              })}
            </ol>
            <div className="cc-start-foot">
              {setupIncomplete ? (
                <button type="button" className="btn btn-link btn-sm" onClick={onStartOnboarding}>
                  Prefer a guided setup? Answer a few questions
                </button>
              ) : (
                <span />
              )}
              <button type="button" className="btn btn-link btn-sm" onClick={hideStart}>
                Hide this list
              </button>
            </div>
          </>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { view: 'mock' as ViewMode, icon: Mic, title: 'Take a mock interview', body: 'A timed round with an AI interviewer who asks follow-ups, then a scorecard.', cta: 'Pick a round' },
              { view: 'jobs' as ViewMode, icon: Target, title: 'Find a role to aim for', body: 'Browse live openings and see what each one asks for.', cta: 'Browse openings' },
              { view: 'resume' as ViewMode, icon: FileText, title: 'Check your resume', body: 'Compare it with the roles you want and see what is missing.', cta: 'Open resume check' },
              {
                view: (goal ? 'today' : 'roadmap') as ViewMode,
                icon: Sun,
                title: todayTasks.length > 0 ? "Today's plan" : 'Plan your prep',
                body: todayTasks.length > 0 ? `${todayTasks.length} task${todayTasks.length === 1 ? '' : 's'} scheduled for today.` : 'Pick a goal and get a day-by-day study plan.',
                cta: todayTasks.length > 0 ? 'Start today' : 'Make a plan',
              },
            ]
              .filter((card) => !hiddenViews.includes(card.view))
              .map(({ view, icon: Icon, title, body, cta }) => (
                <button key={title} type="button" className="cc-launch-card group" onClick={() => onNavigate(view)}>
                  <span className="cc-launch-icon">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="cc-launch-title">{title}</span>
                  <span className="cc-launch-body">{body}</span>
                  <span className="cc-launch-cta">{cta} →</span>
                </button>
              ))}
          </div>
        )}
      </section>
      {(() => {
        const hiring = (spotlight?.companies ?? []).filter((c) => c.openings.length > 0).slice(0, 6)
        if (!hiring.length) return null
        return (
          <section className="cc-card cc-card-wide cc-hiring" aria-labelledby="cc-hiring">
            <div className="cc-card-head">
              <h2 id="cc-hiring" className="cc-card-title">
                Hiring now at companies you know
              </h2>
              <button type="button" className="btn btn-link btn-sm" onClick={() => onNavigate('jobs')}>
                See all {spotlight!.openings.toLocaleString('en-IN')} openings
              </button>
            </div>
            <ul className="cc-hiring-grid">
              {hiring.map((c) => {
                const role = c.openings[0]
                return (
                  <li key={c.id}>
                    <button type="button" className="cc-hiring-item" onClick={() => onOpenJob(role.id)} aria-label={`Open ${role.title} at ${c.name}`}>
                      <CompanyLogo company={c} size={32} />
                      <span className="cc-hiring-copy">
                        <span className="cc-hiring-company">
                          {c.name} <span>· {c.jobCount} open</span>
                        </span>
                        <span className="cc-hiring-role">{role.title}</span>
                        {openingPlace(role) && <span className="cc-hiring-place">{openingPlace(role)}</span>}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
            <p className="cc-hiring-foot">Found one you want? Open it to get a prep plan for that exact role, rehearse its interview, and ask an employee there for a referral.</p>
          </section>
        )
      })()}

      {error && (
        <p className="admin-alert admin-alert-error cc-card-wide" role="alert">
          {error}
        </p>
      )}

      {Boolean(goal) && (
        <Card id="goal" title="Your goal" action={{ label: goal ? 'Open study plan' : 'Make a plan', onClick: () => onNavigate('roadmap') }} empty={goal ? undefined : 'No learning goal yet.'}>
          {goal && (
            <>
              <p className="cc-big">{goal.name || goal.targetRole}</p>
              <p className="cc-text">
                {goal.tracks.length} track{goal.tracks.length === 1 ? '' : 's'} · {goal.hoursPerDay} h/day · {doneTasks} of {allTasks.length} tasks completed
              </p>
              <div className="job-progress" role="progressbar" aria-valuenow={allTasks.length ? Math.round((doneTasks / allTasks.length) * 100) : 0} aria-valuemin={0} aria-valuemax={100} aria-label="Roadmap progress">
                <span style={{ width: `${allTasks.length ? (doneTasks / allTasks.length) * 100 : 0}%` }} />
              </div>
            </>
          )}
        </Card>
      )}

      {(mastered > 0 || startedTopics > 0) && (
        <Card id="curriculum" title="Topics learned" action={{ label: 'Learning tracks', onClick: () => onNavigate('tracks') }}>
          <p className="cc-big">{mastered}</p>
          <p className="cc-text">topics mastered{goalTopicIds.size ? ` of ${goalTopicIds.size} in your plan` : ''} · {startedTopics} started</p>
        </Card>
      )}

      {todayTasks.length > 0 && (
        <Card id="today" title="Today's plan" action={{ label: 'Open', onClick: () => onNavigate('today') }} empty={todayTasks.length ? undefined : goal ? 'Nothing scheduled today.' : 'Create a goal to get a daily plan.'}>
          {todayTasks.length > 0 && (
            <ul className="cc-list">
              {todayTasks.slice(0, 4).map((t) => (
                <li key={t.id} className={t.status === 'Completed' ? 'is-done' : ''}>
                  {t.title} <span className="text-xs text-muted-foreground">· {t.estDurationMinutes} min</span>
                </li>
              ))}
              {todayTasks.length > 4 && <li className="text-xs text-muted-foreground">+{todayTasks.length - 4} more</li>}
            </ul>
          )}
        </Card>
      )}

      {revisionDue > 0 && (
        <Card id="revision" title="Due for revision" action={{ label: 'Revise now', onClick: () => (dueItems[0] && onOpenRevision ? onOpenRevision(dueItems[0]) : onNavigate('today')) }}>
          <p className="cc-big">{revisionDue}</p>
          <p className="cc-text">
            {revisionDue === 1 ? 'item' : 'items'} due today or earlier. Solving it again from memory is what makes it stick.
          </p>
          {dueItems.length > 0 && onOpenRevision && (
            <ul className="cc-list">
              {dueItems.slice(0, 5).map((r) => (
                <li key={r.id}>
                  <button type="button" className="cc-link" onClick={() => onOpenRevision(r)}>
                    {r.topic || (r.entityType === 'DSA' ? 'Coding problem' : 'Design exercise')}
                  </button>{' '}
                  <span className="cc-text">
                    · {r.entityType === 'DSA' ? 'coding problem' : r.entityType === 'SystemDesign' ? 'design' : 'concept'}
                    {r.lastOutcome ? `, last time: ${r.lastOutcome.toLowerCase()}` : ''}
                  </span>
                </li>
              ))}
              {dueItems.length > 5 && <li className="cc-text">and {dueItems.length - 5} more</li>}
              {notesDue > 0 && <li className="cc-text">{notesDue} {notesDue === 1 ? 'note' : 'notes'} to revise in Notes</li>}
            </ul>
          )}
        </Card>
      )}

      {Boolean(data?.recommendedJobs.length) && (
        <Card id="recommended" title="Jobs that fit you" action={{ label: 'See all', onClick: () => onNavigate('jobs') }} empty={loading ? 'Loading…' : data?.recommendedJobs.length ? undefined : 'No openings yet. Set preferences to get ranked matches.'}>
          {data && data.recommendedJobs.length > 0 && (
            <ul className="cc-list">
              {data.recommendedJobs.map((j) => (
                <li key={j.id}>
                  <button type="button" className="cc-link" onClick={() => onOpenJob(j.id)} aria-label={`Open ${j.title} at ${j.companyName}`}>
                    {j.title} · {j.companyName}
                  </button>
                  {j.reasons[0] && <div className="text-xs text-muted-foreground">{j.reasons[0]}</div>}
                </li>
              ))}
              {!data.preferencesSet && <li className="text-xs text-muted-foreground">Set job preferences for ranked matches.</li>}
            </ul>
          )}
        </Card>
      )}

      {Boolean(data?.recentlyVerifiedJobs.length) && (
        <Card id="verified" title="Newly checked openings" action={{ label: 'All jobs', onClick: () => onNavigate('jobs') }} empty={loading ? 'Loading…' : data?.recentlyVerifiedJobs.length ? undefined : 'No verified listings yet.'}>
          {data && data.recentlyVerifiedJobs.length > 0 && (
            <ul className="cc-list">
              {data.recentlyVerifiedJobs.map((j) => (
                <li key={j.id}>
                  <button type="button" className="cc-link" onClick={() => onOpenJob(j.id)} aria-label={`Open ${j.title} at ${j.companyName}`}>
                    {j.title} · {j.companyName}
                  </button>
                  <div className="text-xs text-muted-foreground">verified {j.lastVerifiedAt ? new Date(j.lastVerifiedAt).toLocaleDateString() : '—'}</div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      )}

      {applications.length > 0 && (
        <Card id="applications" title="Applications" action={{ label: 'Open', onClick: () => onNavigate('list') }}>
          <p className="cc-big">{activeApps.length}</p>
          <p className="cc-text">active of {applications.length} tracked · {applications.filter((a) => a.status === 'Offer').length} offer{applications.filter((a) => a.status === 'Offer').length === 1 ? '' : 's'}</p>
        </Card>
      )}

      {(interviewing.length > 0 || upcomingRounds.length > 0) && (
        <Card id="interviews" title="Upcoming interviews" action={{ label: 'Open board', onClick: () => onNavigate('board') }} empty={interviewing.length || upcomingRounds.length ? undefined : 'No interviews scheduled.'}>
          {(interviewing.length > 0 || upcomingRounds.length > 0) && (
            <>
              <p className="cc-big">{interviewing.length}</p>
              <p className="cc-text">application{interviewing.length === 1 ? '' : 's'} in interview stages</p>
              {upcomingRounds.length > 0 && (
                <ul className="cc-list">
                  {upcomingRounds.map((r) => (
                    <li key={r.id}>
                      {r.name} · {r.company} <span className="text-xs text-muted-foreground">· {r.date}</span>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </Card>
      )}

      {(appFollowUps.length > 0 || Boolean(data?.followUpsDue.length)) && (
        <Card id="followups" title="Follow up today" action={{ label: 'Applications', onClick: () => onNavigate('list') }} empty={loading ? 'Loading…' : appFollowUps.length || data?.followUpsDue.length ? undefined : 'Nothing due.'}>
          {(appFollowUps.length > 0 || (data && data.followUpsDue.length > 0)) && (
            <ul className="cc-list">
              {appFollowUps.slice(0, 3).map((a) => (
                <li key={a.id}>
                  {a.role} · {a.company} <span className="text-xs text-muted-foreground">· follow up by {a.followUpDate}</span>
                </li>
              ))}
              {data?.followUpsDue.slice(0, 3).map((f) => (
                <li key={f.id}>
                  <button type="button" className="cc-link" onClick={() => onOpenJob(f.jobId)} aria-label={`Open outreach for ${f.jobTitle}`}>
                    {f.name} · {f.jobTitle}
                  </button>
                  <span className="text-xs text-muted-foreground"> · {f.followUpDate}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      )}

      {Boolean(data?.preparations.length) && (
        <Card id="prep" title="Jobs you're preparing for" action={{ label: 'Jobs', onClick: () => onNavigate('jobs') }} empty={loading ? 'Loading…' : data?.preparations.length ? undefined : 'Open a job and choose Prepare for this job.'}>
          {data && data.preparations.length > 0 && (
            <ul className="cc-list">
              {data.preparations.map((p) => (
                <li key={p.jobId}>
                  <button type="button" className="cc-link" onClick={() => onOpenJob(p.jobId)} aria-label={`Open preparation for ${p.jobTitle}`}>
                    {p.jobTitle} · {p.companyName}
                  </button>
                  <div className="text-xs text-muted-foreground">
                    {p.addedTaskCount} tasks on your calendar · {p.completedItemIds} items marked prepared
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      )}

      {Boolean(data?.interviews.latest) && (
        <Card id="weak" title="What to work on" action={data?.interviews.latest ? { label: 'Open report', onClick: () => onOpenJob(data.interviews.latest!.jobId ?? '') } : undefined} empty={loading ? 'Loading…' : data?.interviews.latest ? undefined : 'Take a mock interview to see what to work on.'}>
          {data?.interviews.latest && (
            <>
              <p className="cc-big">{data.interviews.weakAreas}</p>
              <p className="cc-text">
                weak area{data.interviews.weakAreas === 1 ? '' : 's'} from your latest interview for {data.interviews.jobTitle}
                {data.interviews.latest.needsImprovement[0] ? `: ${data.interviews.latest.needsImprovement[0]}` : ''}
              </p>
            </>
          )}
        </Card>
      )}

      {mockCount > 0 && (
        <Card id="mock" title="Mock interviews" action={{ label: 'Practise again', onClick: () => onNavigate('mock') }}>
          <p className="cc-big">{mockCount}</p>
          <p className="cc-text">
            {mockCount === 1 ? 'round' : 'rounds'} done · {data?.interviews.completed ?? 0} for a specific job · {mockInterviewSummaries.length} general
            {data?.interviews.latest ? ` · latest: ${data.interviews.latest.metrics.filter((m) => m.total > 0 && m.demonstrated / m.total >= 0.6).length}/${data.interviews.latest.metrics.length} areas demonstrated` : ''}
          </p>
        </Card>
      )}

      {(data?.networking.contacts ?? 0) > 0 && (
        <Card id="networking" title="People you've contacted" action={{ label: 'Jobs', onClick: () => onNavigate('jobs') }}>
          <p className="cc-big">{data?.networking.contacts ?? 0}</p>
          <p className="cc-text">contacts saved · {data?.networking.active ?? 0} contacted</p>
        </Card>
      )}

      {upcoming.length > 0 && (
        <Card id="upcoming" title="Coming up" action={{ label: 'Study plan', onClick: () => onNavigate('roadmap') }} empty={upcoming.length ? undefined : 'Nothing scheduled after today.'}>
          {upcoming.length > 0 && (
            <ul className="cc-list">
              {upcoming.map((t) => (
                <li key={t.id}>
                  {t.title} <span className="text-xs text-muted-foreground">· {t.date}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      )}

      {!showStart && (
        <Card id="profile" title="Your plan" action={{ label: 'Settings', onClick: () => onNavigate('settings') }}>
          <p className="cc-big">{plan?.displayName ?? '—'}</p>
          <p className="cc-text">
            {data?.resume ? `Resume: ${data.resume.title}` : 'No resume yet'} · {data?.preferencesSet ? 'Job preferences set' : 'Job preferences not set'}
          </p>
          {plan?.isDefault && (
            <a href="/pricing" className="btn btn-ghost btn-sm mt-2">
              See passes
            </a>
          )}
        </Card>
      )}
    </div>
  )
}
