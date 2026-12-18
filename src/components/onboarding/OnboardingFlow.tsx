import { useMemo, useRef, useState } from 'react'
import { ArrowRight, Briefcase, CalendarCheck, Mic } from 'lucide-react'
import { v4 as uuidv4 } from 'uuid'
import { careerPaths } from '../../data/careerPaths'
import { findTrack, getCurriculum } from '../../lib/curriculum/registry'
import { dateKey } from '../../lib/learningPlan'
import { fetchPreferences, savePreferences } from '../../lib/jobs/client'
import { ROLE_CATEGORIES, type RegionPreference } from '../../lib/jobs/taxonomy'
import { emptyPreferences } from '../../lib/jobs/types'
import { generateRoadmap } from '../../lib/roadmapGenerator'
import { ROUNDS, roundForRole } from '../../lib/interview/config'
import type { ExperienceLevel, Goal, OnboardingState, RoadmapDay } from '../../types'

/** Where the learner goes when setup ends. */
export type OnboardingNext = 'mock' | 'home'

interface Props {
  /** First name to greet by, or null to greet without one. */
  firstName: string | null
  hasGoal: boolean
  /** True with a pass: the last screen offers any round instead of the free one. */
  isPro: boolean
  onCreateGoal: (goal: Goal, roadmap: RoadmapDay[]) => void
  onComplete: (state: OnboardingState, next: OnboardingNext) => void
}

type StepId = 'role' | 'experience' | 'time' | 'ready'
const QUESTIONS: StepId[] = ['role', 'experience', 'time']

/** Plain bands instead of a number field: one tap on a phone, and each maps to the level the plan uses. */
const EXPERIENCE = [
  { id: 'fresher', label: 'Student or fresher', years: 0, level: 'Beginner' },
  { id: 'junior', label: '1 to 3 years', years: 2, level: 'Intermediate' },
  { id: 'mid', label: '4 to 7 years', years: 5, level: 'Advanced' },
  { id: 'senior', label: '8 years or more', years: 9, level: 'Advanced' },
] as const satisfies readonly { id: string; label: string; years: number; level: ExperienceLevel }[]

const HOURS = [1, 2, 3, 4]

/** Learners in India see Indian openings first; everyone else sees every region until they choose in Find jobs. */
function defaultRegion(): RegionPreference {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
    return zone === 'Asia/Kolkata' || zone === 'Asia/Calcutta' ? 'india' : 'any'
  } catch {
    return 'any'
  }
}

/**
 * First-run setup: three one-tap questions, then a screen that explains how the
 * product fits together and offers the free mock interview straight away. The
 * answers build the study plan and rank jobs; location, skills and the resume are
 * asked for later, where they are used (Find jobs, Resume check).
 */
export default function OnboardingFlow({ firstName, hasGoal, isPro, onCreateGoal, onComplete }: Props) {
  const [step, setStep] = useState<StepId>('role')
  const [roleCategory, setRoleCategory] = useState<string>('')
  const [experienceId, setExperienceId] = useState<(typeof EXPERIENCE)[number]['id'] | ''>('')
  const [hours, setHours] = useState(2)
  const [weekendsOff, setWeekendsOff] = useState(true)
  const [goalCreated, setGoalCreated] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const prefsSaving = useRef<Promise<void> | null>(null)

  const category = ROLE_CATEGORIES.find((c) => c.id === roleCategory) ?? null
  // A role lists its career paths best first; take the first one that exists, not the first in file order.
  const path = useMemo(() => (category ? category.careerPathIds.map((id) => careerPaths.find((p) => p.id === id)).find(Boolean) ?? null : null), [category])
  const pathTracks = useMemo(() => (path ? path.tracks.filter((t) => getCurriculum().listedIds.has(t.trackId)).map((t) => ({ ...t, track: findTrack(t.trackId) })).filter((t) => t.track) : []), [path])
  const experience = EXPERIENCE.find((e) => e.id === experienceId) ?? null
  // The round Mock interviews opens on for this role, named on the last screen so the first interview fits the job.
  const firstRound = useMemo(() => {
    const id = roundForRole(roleCategory)
    if (!id) return null
    return ROUNDS.find((r) => r.id === id)?.label ?? (category ? `${category.label} interview` : null)
  }, [roleCategory, category])
  const level: ExperienceLevel = experience?.level ?? 'Beginner'
  const questionIndex = QUESTIONS.indexOf(step)

  const state = (skipped: string[] = []): OnboardingState => ({ completedAt: new Date().toISOString(), skippedSteps: skipped, careerPathId: path?.id ?? null, roleCategory: roleCategory || null, experienceLevel: roleCategory ? level : null, hoursPerDay: hours })

  /** Saves the role and experience into job preferences without overwriting anything set earlier in Find jobs. */
  const saveJobPreferences = async () => {
    try {
      const existing = await fetchPreferences().catch(() => null)
      const base = existing ?? { ...emptyPreferences(), regionPreference: defaultRegion() }
      await savePreferences({
        ...base,
        roleCategories: roleCategory ? Array.from(new Set([roleCategory, ...base.roleCategories])) : base.roleCategories,
        experienceYears: experience ? experience.years : base.experienceYears,
      })
    } catch {
      // Jobs still list without preferences; the learner can set them in Find jobs.
    }
  }

  const buildPlan = () => {
    if (path && category && !hasGoal && !goalCreated) {
      const today = dateKey()
      const now = new Date().toISOString()
      const goal: Goal = { id: uuidv4(), name: `${category.label} plan`, targetRole: category.label, companyType: '', startDate: today, durationDays: 90, hoursPerDay: hours, restDays: weekendsOff ? [0, 6] : [], tracks: pathTracks.map((t, order) => ({ trackId: t.trackId, priority: t.priority, order })), status: 'Active', goalType: 'Ongoing', createdAt: now, updatedAt: now, outcome: 'career', careerPathId: path.id, experienceLevel: level }
      onCreateGoal(goal, generateRoadmap(goal))
      setGoalCreated(true)
    }
    prefsSaving.current = saveJobPreferences()
    setStep('ready')
  }

  /** Leaves setup once the job preferences have landed, so Find jobs opens with them; never holds anyone more than a few seconds. */
  const finish = async (next: OnboardingNext) => {
    if (leaving) return
    setLeaving(true)
    if (prefsSaving.current) await Promise.race([prefsSaving.current, new Promise((resolve) => window.setTimeout(resolve, 4000))])
    onComplete(state(), next)
  }

  const back = () => setStep(QUESTIONS[Math.max(0, questionIndex - 1)])

  return (
    <div className="onb" role="region" aria-labelledby="onb-title">
      {step !== 'ready' && (
        <>
          <div className="onb-progress" aria-hidden="true">
            <div className="onb-progress-bar" style={{ width: `${Math.round(((questionIndex + 1) / QUESTIONS.length) * 100)}%` }} />
          </div>
          <p className="onb-step">
            Step {questionIndex + 1} of {QUESTIONS.length}
          </p>
        </>
      )}

      {step === 'role' && (
        <section className="onb-card">
          <p className="onb-hello">Welcome{firstName ? `, ${firstName}` : ''}. Three quick taps and you&apos;re in.</p>
          <h1 id="onb-title" className="onb-title">
            What role are you preparing for?
          </h1>
          <p className="onb-text">We use it to pick your practice rounds, build a day-by-day study plan and rank jobs for you.</p>
          <div className="onb-grid onb-grid-2" role="group" aria-label="Career target">
            {ROLE_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`onb-choice${roleCategory === c.id ? ' is-on' : ''}`}
                aria-pressed={roleCategory === c.id}
                onClick={() => {
                  setRoleCategory(c.id)
                  setStep('experience')
                }}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="onb-actions">
            <button type="button" className="btn btn-ghost" onClick={() => onComplete(state(['all']), 'home')}>
              Skip for now
            </button>
          </div>
        </section>
      )}

      {step === 'experience' && (
        <section className="onb-card">
          <h1 id="onb-title" className="onb-title">
            How much work experience do you have?
          </h1>
          <p className="onb-text">It sets how hard your first rounds are and where your plan starts.</p>
          <div className="onb-grid onb-grid-2" role="group" aria-label="Experience">
            {EXPERIENCE.map((e) => (
              <button
                key={e.id}
                type="button"
                className={`onb-choice${experienceId === e.id ? ' is-on' : ''}`}
                aria-pressed={experienceId === e.id}
                onClick={() => {
                  setExperienceId(e.id)
                  setStep('time')
                }}
              >
                {e.label}
              </button>
            ))}
          </div>
          <div className="onb-actions">
            <button type="button" className="btn btn-ghost" onClick={back}>
              Back
            </button>
          </div>
        </section>
      )}

      {step === 'time' && (
        <section className="onb-card">
          <h1 id="onb-title" className="onb-title">
            How much time can you give it each day?
          </h1>
          <div className="pref-chips" role="group" aria-label="Hours per day">
            {HOURS.map((h) => (
              <button key={h} type="button" className="pref-chip" aria-pressed={hours === h} onClick={() => setHours(h)}>
                {h === 1 ? '1 hour' : `${h} hours`}
              </button>
            ))}
          </div>
          <label className="admin-check">
            <input type="checkbox" checked={weekendsOff} onChange={(e) => setWeekendsOff(e.target.checked)} /> <span>Keep weekends free</span>
          </label>
          {hasGoal ? (
            <p className="onb-text">You already have a study plan, so we&apos;ll keep it as it is.</p>
          ) : path && pathTracks.length > 0 ? (
            <p className="onb-text">
              We&apos;ll build a <strong>{path.title}</strong> plan: {pathTracks.length} subjects, starting with {pathTracks[0].track!.title}. You can change it any time.
            </p>
          ) : null}
          <div className="onb-actions">
            <button type="button" className="btn btn-ghost" onClick={back}>
              Back
            </button>
            <button type="button" className="btn btn-primary" onClick={buildPlan}>
              {hasGoal || !path ? 'Continue' : 'Build my plan'}
            </button>
          </div>
        </section>
      )}

      {step === 'ready' && (
        <section className="onb-card">
          <h1 id="onb-title" className="onb-title">
            You&apos;re set{firstName ? `, ${firstName}` : ''}. Here&apos;s how Prep works.
          </h1>
          <ol className="onb-loop">
            <li>
              <span className="onb-loop-icon" aria-hidden="true">
                <Mic size={18} />
              </span>
              <span>
                <strong>Take a mock interview.</strong> {firstRound ? `Your first round: ${firstRound}, timed, with` : 'A timed round with'} an AI interviewer who asks follow-ups. The scorecard shows exactly what to fix.
              </span>
            </li>
            <li>
              <span className="onb-loop-icon" aria-hidden="true">
                <CalendarCheck size={18} />
              </span>
              <span>
                <strong>Follow today&apos;s plan.</strong> {goalCreated || hasGoal ? `Your study plan is ready at ${hours} ${hours === 1 ? 'hour' : 'hours'} a day.` : 'Make a study plan from Learn whenever you want one.'} Each day lists what to study, and revision brings back what you got wrong.
              </span>
            </li>
            <li>
              <span className="onb-loop-icon" aria-hidden="true">
                <Briefcase size={18} />
              </span>
              <span>
                <strong>Apply with an edge.</strong> Find live jobs that fit{category ? ` ${category.label} roles` : ''}, check your resume against them and ask an employee there for a referral.
              </span>
            </li>
          </ol>
          <div className="onb-actions onb-actions-stack">
            <button type="button" className="btn btn-primary onb-cta" disabled={leaving} onClick={() => void finish('mock')}>
              <span>{isPro ? 'Start a mock interview' : 'Start my free mock interview'}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button type="button" className="btn btn-ghost" disabled={leaving} onClick={() => void finish('home')}>
              Go to my home page
            </button>
          </div>
          {!isPro && <p className="onb-note">Free plan: one 20-minute round every day, no card needed.</p>}
        </section>
      )}
    </div>
  )
}
