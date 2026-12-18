import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Briefcase, Check, CirclePlus, Clock, Map as MapIcon, Mic, Play, Search, Table2 } from 'lucide-react'
import type { CurriculumTrack } from '../../types'
import { ensureTracks } from '../../lib/curriculum/registry'
import { countTrack } from '../../data/curriculum/define'
import { formatMinutes, trackOutline, trackProgress, type TopicState } from '../../lib/learningProgress'
import { roundIdForTrack } from '../../lib/interview/curriculumRounds'

export type TrackView = 'map' | 'table'

const KIND_LABEL: Record<string, string> = {
  language: 'Programming language',
  framework: 'Framework',
  domain: 'Subject',
  tooling: 'Tool or platform',
  projects: 'Projects',
  interview: 'Interview prep',
  custom: 'Your track',
}

const STATE_LABEL: Record<TopicState, string> = { new: 'Not started', learning: 'In progress', done: 'Learned' }

/** Where the learner practises a track's subject outside its lessons, and the page that does it. */
type PracticeView = 'dsa' | 'systemDesign' | 'labs'
interface Practice {
  text: string
  action?: { label: string; view?: PracticeView; trackId?: string }
}

const DATA_FAMILIES = new Set(['Data Analytics & BI', 'Data Science', 'Data Engineering'])

function practiceFor(track: CurriculumTrack, isPro: boolean, tracksById: Map<string, CurriculumTrack>): Practice {
  const sandbox = isPro ? 'Each topic’s Practice tab' : 'With a pass, each topic’s Practice tab'
  const runsSql = track.code?.id === 'sql' || (track.languages || []).some((l) => /sql/i.test(l))
  if (track.id === 'track-dsa' || track.id === 'track-algorithms')
    return { text: 'Solve the coding problems, grouped by pattern, in Java, Python, C++, Go, TypeScript or JavaScript. Tests check every submission.', action: { label: 'Coding problems', view: 'dsa' } }
  if (track.id === 'track-hld' || track.id === 'track-lld' || track.id === 'track-distributed-systems' || track.id === 'track-microservices')
    return { text: 'Work through the design exercises in order: gather requirements, sketch the design, use hints when stuck, then compare with a reference design.', action: { label: 'System design exercises', view: 'systemDesign' } }
  if (track.kind === 'projects') return { text: 'Build the projects one at a time, so you finish with work you can walk an interviewer through.' }
  if (runsSql) return { text: `${sandbox} runs your SQL on a real PostgreSQL database in the browser. Write each query yourself before you read the answer.` }
  if (track.family && DATA_FAMILIES.has(track.family)) {
    const projects = [...tracksById.values()].find((t) => t.kind === 'projects' && t.family === track.family)
    return {
      text: `Redo each lesson’s worked examples yourself before reading the answer, then build a project you can show in interviews${projects ? ` from ${projects.title}` : ''}.`,
      action: projects ? { label: projects.title, trackId: projects.id } : undefined,
    }
  }
  if (track.kind === 'language' || track.kind === 'framework')
    return { text: `${sandbox} runs your code in Java, Python, C++, Go, TypeScript or JavaScript. Then debug real broken systems in the labs.`, action: { label: 'Debugging labs', view: 'labs' } }
  return { text: `Answer the questions at the end of every lesson before moving on. ${isPro ? 'The Practice tab adds quizzes and drills for each topic.' : 'With a pass, the Practice tab adds quizzes and drills for each topic.'}` }
}

function topicMinutes(topic: CurriculumTrack['levels'][number]['categories'][number]['modules'][number]['topics'][number]): number {
  return topic.subtopics.reduce((n, s) => n + s.tasks.reduce((m, t) => m + (t.estDurationMinutes || 30), 0), 0)
}

/**
 * One track: what it covers, where the learner is, and two ways to see the syllabus:
 * a map of its sections with every topic coloured by progress, and a table.
 */
export default function TrackPage({
  track,
  tracksById,
  states,
  inPlan,
  view,
  onView,
  onBack,
  onOpenTopic,
  onOpenTrack,
  onTogglePlan,
  onSchedule,
  isPro = true,
  onRehearse,
  onOpenView,
}: {
  track: CurriculumTrack
  tracksById: Map<string, CurriculumTrack>
  states: Map<string, TopicState>
  inPlan: boolean
  view: TrackView
  onView: (v: TrackView) => void
  onBack: () => void
  onOpenTopic: (topicId: string, categoryId: string) => void
  onOpenTrack: (trackId: string) => void
  /** Adds or removes the track from the active plan; null when there is no plan yet. */
  onTogglePlan: (() => void) | null
  onSchedule: (context: { trackId: string; categoryId?: string; topicId?: string }) => void
  isPro?: boolean
  /** Opens Mock interviews with this round chosen. */
  onRehearse?: (roundId: string) => void
  /** Opens another page: a practice page, or Find jobs. */
  onOpenView?: (view: PracticeView | 'jobs') => void
}) {
  const [filter, setFilter] = useState('')
  useEffect(() => {
    void ensureTracks([track.id, ...(track.prerequisites || [])])
  }, [track.id, track.prerequisites])

  const outline = useMemo(() => trackOutline(track), [track])
  const counts = useMemo(() => countTrack(track), [track])
  const progress = useMemo(() => trackProgress(track, states), [track, states])
  const first = outline[0]?.topics[0]
  const next = progress.next
  const nextSection = next ? outline.find((s) => s.topics.some((t) => t.id === next.id))?.category : undefined
  const q = filter.trim().toLowerCase()
  const matchesFilter = (title: string, extra = '') => !q || `${title} ${extra}`.toLowerCase().includes(q)
  const prereqs = (track.prerequisites || []).map((id) => tracksById.get(id)).filter((t): t is CurriculumTrack => Boolean(t))
  const practice = practiceFor(track, isPro, tracksById)
  const practiceAction = practice.action
  const realConcepts = (topic: (typeof outline)[number]['topics'][number]) => topic.subtopics.filter((s) => !(topic.subtopics.length === 1 && s.title === 'Fundamentals'))

  return (
    <div className="track-page animate-rise">
      <button type="button" className="track-back" onClick={onBack}>
        <ArrowLeft size={16} aria-hidden="true" /> All tracks
      </button>

      <header className="track-hero">
        <div className="track-hero-main">
          <span className="track-hero-icon" aria-hidden="true">
            {track.icon || '📘'}
          </span>
          <div className="min-w-0">
            <p className="track-kicker">
              {[track.family, track.kind ? KIND_LABEL[track.kind] : '', track.level && track.level !== 'All Levels' ? track.level : ''].filter(Boolean).join(' · ')}
            </p>
            <h1 className="track-title">{track.title}</h1>
            <p className="track-desc">{track.description}</p>
            <ul className="track-stats" aria-label="Size of this track">
              <li>
                <strong>{counts.categories}</strong> sections
              </li>
              <li>
                <strong>{counts.topics}</strong> topics
              </li>
              <li>
                <Clock size={14} aria-hidden="true" /> about <strong>{formatMinutes(counts.minutes)}</strong>
              </li>
              {track.languages?.length ? <li>Taught in {track.languages.join(', ')}</li> : null}
            </ul>
          </div>
        </div>
        <div className="track-hero-side">
          <div className="track-progress" aria-label={`${progress.done} of ${progress.total} topics learned`}>
            <div className="track-progress-row">
              <span>Your progress</span>
              <strong>
                {progress.done} of {progress.total} learned
              </strong>
            </div>
            <div className="track-bar" aria-hidden="true">
              <span className="is-done" style={{ width: `${progress.total ? (progress.done / progress.total) * 100 : 0}%` }} />
              <span className="is-learning" style={{ width: `${progress.total ? (progress.learning / progress.total) * 100 : 0}%` }} />
            </div>
          </div>
          <div className="track-actions">
            {next && nextSection ? (
              <button type="button" className="btn btn-primary inline-flex items-center gap-2" onClick={() => onOpenTopic(next.id, nextSection.id)}>
                <Play size={15} aria-hidden="true" /> {progress.done || progress.learning ? 'Continue' : 'Start'}: {next.title}
              </button>
            ) : first && outline[0] ? (
              <button type="button" className="btn btn-primary inline-flex items-center gap-2" onClick={() => onOpenTopic(first.id, outline[0].category.id)}>
                <Check size={15} aria-hidden="true" /> Review from the start
              </button>
            ) : null}
            {onTogglePlan ? (
              <button type="button" className={`btn ${inPlan ? 'btn-ghost track-in-plan' : 'btn-ghost'} inline-flex items-center gap-2`} onClick={onTogglePlan} aria-pressed={inPlan}>
                {inPlan ? <Check size={15} aria-hidden="true" /> : <CirclePlus size={15} aria-hidden="true" />}
                {inPlan ? 'In my study plan' : 'Add to my study plan'}
              </button>
            ) : (
              <button type="button" className="btn btn-ghost inline-flex items-center gap-2" onClick={() => onSchedule({ trackId: track.id })}>
                <CirclePlus size={15} aria-hidden="true" /> Make a study plan with it
              </button>
            )}
          </div>
          {inPlan && <p className="track-hint">Its topics are scheduled into the free days of your plan.</p>}
        </div>
      </header>

      <section className="track-path" aria-labelledby="track-path-title">
        <h2 id="track-path-title" className="track-path-title">
          How to master {track.title}
        </h2>
        <ol className="track-path-steps">
          <li>
            <span className="track-path-num" aria-hidden="true">
              1
            </span>
            <div>
              <h3>Learn it in order</h3>
              <p>
                {counts.topics} topics, each a short lesson with worked examples and questions to check yourself. Start at the top or pick up where you stopped.
              </p>
            </div>
          </li>
          <li>
            <span className="track-path-num" aria-hidden="true">
              2
            </span>
            <div>
              <h3>Practise until it sticks</h3>
              <p>{practice.text}</p>
              {practiceAction && (practiceAction.view ? onOpenView : true) && (
                <button
                  type="button"
                  className="track-path-link"
                  onClick={() => (practiceAction.trackId ? onOpenTrack(practiceAction.trackId) : practiceAction.view && onOpenView?.(practiceAction.view))}
                >
                  {practiceAction.label} <ArrowRight size={14} aria-hidden="true" />
                </button>
              )}
            </div>
          </li>
          {onRehearse && (
            <li>
              <span className="track-path-num" aria-hidden="true">
                3
              </span>
              <div>
                <h3>Rehearse the interview</h3>
                <p>A timed mock round on this subject. The interviewer asks what real interviews ask, follows up on your answers and scores you at the end.</p>
                <button type="button" className="track-path-link" onClick={() => onRehearse(roundIdForTrack(track.id))}>
                  <Mic size={14} aria-hidden="true" /> Practise this interview
                </button>
              </div>
            </li>
          )}
          {onOpenView && (
            <li>
              <span className="track-path-num" aria-hidden="true">
                {onRehearse ? 4 : 3}
              </span>
              <div>
                <h3>Apply for the job</h3>
                <p>Find openings that ask for it, check your resume against one, and ask someone who works there for a referral.</p>
                <button type="button" className="track-path-link" onClick={() => onOpenView('jobs')}>
                  <Briefcase size={14} aria-hidden="true" /> Find jobs
                </button>
              </div>
            </li>
          )}
        </ol>
      </section>

      {prereqs.length > 0 && (
        <section className="track-prereq" aria-label="Learn these first">
          <span>Learn these first</span>
          {prereqs.map((p) => (
            <button key={p.id} type="button" onClick={() => onOpenTrack(p.id)}>
              <span aria-hidden="true">{p.icon || '📘'}</span> {p.title}
            </button>
          ))}
        </section>
      )}

      <div className="track-toolbar">
        <div className="view-toggle" role="group" aria-label="Show the syllabus as">
          <button type="button" aria-pressed={view === 'map'} onClick={() => onView('map')}>
            <MapIcon size={14} aria-hidden="true" /> Map
          </button>
          <button type="button" aria-pressed={view === 'table'} onClick={() => onView('table')}>
            <Table2 size={14} aria-hidden="true" /> Table
          </button>
        </div>
        <label className="track-filter">
          <Search size={15} aria-hidden="true" />
          <input type="search" placeholder="Find a topic in this track" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Find a topic in this track" />
        </label>
        <ul className="track-legend" aria-label="Colour key">
          <li>
            <span className="dot is-done" /> Learned
          </li>
          <li>
            <span className="dot is-learning" /> In progress
          </li>
          <li>
            <span className="dot is-new" /> Not started
          </li>
        </ul>
      </div>

      {view === 'map' ? (
        <ol className="track-map">
          {outline.map(({ category, topics }, si) => {
            const visible = topics.filter((t) => matchesFilter(t.title, t.subtopics.map((s) => s.title).join(' ')))
            if (!visible.length) return null
            const done = topics.filter((t) => states.get(t.id) === 'done').length
            const minutes = topics.reduce((n, t) => n + topicMinutes(t), 0)
            const complete = done === topics.length && topics.length > 0
            return (
              <li key={category.id} className={`track-stop ${complete ? 'is-complete' : done ? 'is-started' : ''}`}>
                <span className="track-stop-num" aria-hidden="true">
                  {complete ? <Check size={14} /> : si + 1}
                </span>
                <div className="track-stop-body">
                  <div className="track-stop-head">
                    <div className="min-w-0">
                      <h2>
                        <span className="sr-only">Section {si + 1}: </span>
                        {category.title}
                      </h2>
                      {category.description && <p>{category.description}</p>}
                    </div>
                    <div className="track-stop-meta">
                      <span>
                        {done} of {topics.length} learned · about {formatMinutes(minutes)}
                      </span>
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => onSchedule({ trackId: track.id, categoryId: category.id })}>
                        + Plan this section
                      </button>
                    </div>
                  </div>
                  <ul className="track-topics">
                    {visible.map((topic) => {
                      const state = states.get(topic.id) ?? 'new'
                      return (
                        <li key={topic.id}>
                          <button
                            type="button"
                            id={`topic-item-${topic.id}`}
                            data-topic-id={topic.id}
                            className={`track-topic is-${state}`}
                            onClick={() => onOpenTopic(topic.id, category.id)}
                            title={topic.description || topic.title}
                          >
                            {state === 'done' && <Check size={13} aria-hidden="true" />}
                            <span>{topic.title}</span>
                            <span className="sr-only"> ({STATE_LABEL[state]})</span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </li>
            )
          })}
        </ol>
      ) : (
        <div className="track-table-wrap">
          <table className="track-table">
            <caption className="sr-only">Every topic in {track.title}, in study order</caption>
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Topic</th>
                <th scope="col">What it covers</th>
                <th scope="col">Time</th>
                <th scope="col">Status</th>
                <th scope="col">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            {outline.map(({ category, topics }, si) => {
              const visible = topics.filter((t) => matchesFilter(t.title, t.subtopics.map((s) => s.title).join(' ')))
              if (!visible.length) return null
              const offset = outline.slice(0, si).reduce((n, s) => n + s.topics.length, 0)
              return (
                <tbody key={category.id}>
                  <tr className="track-table-section">
                    <th scope="colgroup" colSpan={6}>
                      Section {si + 1}: {category.title}
                    </th>
                  </tr>
                  {visible.map((topic) => {
                    const state = states.get(topic.id) ?? 'new'
                    const concepts = realConcepts(topic)
                    return (
                      <tr key={topic.id}>
                        <td className="track-table-num">{offset + topics.indexOf(topic) + 1}</td>
                        <td>
                          <button type="button" className="track-table-topic" onClick={() => onOpenTopic(topic.id, category.id)}>
                            {topic.title}
                          </button>
                        </td>
                        <td className="track-table-covers">{concepts.length ? concepts.map((c) => c.title).join(' · ') : topic.description || '—'}</td>
                        <td className="whitespace-nowrap">{formatMinutes(topicMinutes(topic))}</td>
                        <td>
                          <span className={`track-state is-${state}`}>{STATE_LABEL[state]}</span>
                        </td>
                        <td className="whitespace-nowrap text-right">
                          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onSchedule({ trackId: track.id, categoryId: category.id, topicId: topic.id })} aria-label={`Add ${topic.title} to a day in my plan`}>
                            + Plan
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              )
            })}
          </table>
        </div>
      )}
      {q && !outline.some(({ topics }) => topics.some((t) => matchesFilter(t.title, t.subtopics.map((s) => s.title).join(' ')))) && (
        <p className="lesson-muted" role="status">
          No topic in this track matches “{filter}”.
        </p>
      )}
    </div>
  )
}
