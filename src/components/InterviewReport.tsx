import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import type { InterviewSessionTranscript, MockInterviewSummary } from '../types'
import { getInterviewSessionTranscript } from '../db'
import { LEVELS, personaById, verdictTone, type InterviewSetup } from '../lib/interview/config'
import { countHints, requestScorecard } from '../lib/interview/scoring'
import { useRoundById } from '../lib/interview/hooks'
import { renderMarkdownRich } from '../lib/markdown'
import { searchCurriculum } from '../lib/curriculum/registry'
import AnswerRetrySection from './AnswerRetrySection'
import { ArrowRight, Check } from 'lucide-react'
import { usePricing } from '../lib/billing/usePricing'
import { PLANS } from '../lib/billing/plan'

interface InterviewReportProps {
  summary: MockInterviewSummary
  onClose: () => void
  onRetake?: () => void
  /** False for accounts on the free plan: the report then shows what a pass adds for this learner. */
  isPro?: boolean
  onUpgrade?: () => void
  /** Saves a scorecard produced again for a round whose feedback failed the first time. */
  onUpdate?: (summary: MockInterviewSummary) => void
  /** Opens a learning topic; "Revise next" topics that match the curriculum become links. */
  onOpenTopic?: (topicId: string) => void
}

export function VerdictBadge({ verdict, size = 'sm' }: { verdict: MockInterviewSummary['verdict']; size?: 'sm' | 'lg' }) {
  if (!verdict) return null
  return <span className={`iv-verdict is-${verdictTone(verdict)} ${size === 'lg' ? 'is-lg' : ''}`}>{verdict}</span>
}

export function ScoreRing({ score, size = 72 }: { score: number; size?: number }) {
  const stroke = 7
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const tone = score >= 70 ? 'good' : score >= 50 ? 'ok' : 'bad'
  return (
    <svg className={`iv-ring is-${tone}`} width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`Overall score ${score} out of 100`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth={stroke} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - score / 100)} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle" fontSize={size * 0.28} fontWeight="800" fill="currentColor">
        {score}
      </text>
    </svg>
  )
}

/** Full scorecard for a finished mock interview, with the transcript underneath. */
/**
 * Free plan: the moment after a scorecard is when a learner knows exactly what to work on. Name their weakest
 * area and what a pass lets them do about it today, instead of a generic pitch.
 */
function NextStepForFree({ summary, onUpgrade }: { summary: MockInterviewSummary; onUpgrade: () => void }) {
  const { pricing } = usePricing()
  const fromPrice = pricing.plans[0]?.priceLabel ?? `₹${PLANS[0].priceInr}`
  const weakest = [...(summary.dimensions ?? [])].sort((a, b) => a.score - b.score)[0]
  const topics = summary.recommendedRevisionTopics.slice(0, 2)
  const coding = /coding|dsa|machine/i.test(summary.roundId ?? '')
  const title =
    weakest && weakest.score <= 3
      ? `${weakest.name} is what held this round back (${weakest.score}/5)`
      : typeof summary.overallScore === 'number'
        ? `You scored ${summary.overallScore}/100. Practise again while this is fresh`
        : 'Practise again while this is fresh'
  return (
    <section className="rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card to-card p-5" aria-label="Your next step">
      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">Your next step</p>
      <h4 className="text-lg font-display font-bold mt-1 text-foreground leading-snug">{title}</h4>
      <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
        Scores move when you practise the same skill again while the feedback is fresh, at the level of the real interview. On the free plan your next round is tomorrow, at Easy level for 20 minutes.
      </p>
      <ul className="mt-3 space-y-1.5 text-sm">
        {[
          'Another round now, at Medium or Hard, for 30 to 60 minutes',
          topics.length ? `Lessons, quizzes and revision for ${topics.join(' and ')}` : 'Every learning track, with quizzes and revision',
          coding ? 'Coding problems checked against hidden tests, like the real round' : 'Your resume checked against the jobs you are applying for',
        ].map((item) => (
          <li key={item} className="flex items-start gap-2">
            <Check size={15} className="text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="button" className="btn btn-primary inline-flex items-center gap-2" onClick={onUpgrade}>
          Practise again now · from {fromPrice} <ArrowRight size={15} aria-hidden="true" />
        </button>
        <span className="text-xs text-muted-foreground">{PLANS[0].name} · one payment by UPI or card · never renews on its own</span>
      </div>
    </section>
  )
}

export default function InterviewReport({ summary, onClose, onRetake, onUpdate, onOpenTopic, isPro = true, onUpgrade }: InterviewReportProps) {
  const [transcript, setTranscript] = useState<InterviewSessionTranscript | null | undefined>(undefined)
  const [showTranscript, setShowTranscript] = useState(false)
  const [openAnswer, setOpenAnswer] = useState<number | null>(0)
  const [regen, setRegen] = useState<{ busy: boolean; error: string | null }>({ busy: false, error: null })
  const round = useRoundById(summary.roundId)
  const persona = personaById(summary.personaId)

  useEffect(() => {
    let cancelled = false
    getInterviewSessionTranscript(summary.id)
      .then((t) => {
        if (!cancelled) setTranscript(t ?? null)
      })
      .catch(() => {
        if (!cancelled) setTranscript(null)
      })
    return () => {
      cancelled = true
    }
  }, [summary.id])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (typeof document === 'undefined') return null

  const turns = transcript?.transcript || []
  const scored = typeof summary.overallScore === 'number' && !summary.incomplete
  const canRegenerate = Boolean(onUpdate && summary.incomplete && summary.roundId && turns.some((t) => t.role === 'candidate'))

  const regenerate = async () => {
    if (!onUpdate || regen.busy) return
    setRegen({ busy: true, error: null })
    try {
      const level = (LEVELS.some((l) => l.id === summary.difficulty) ? summary.difficulty : 'Medium') as InterviewSetup['level']
      const setup: InterviewSetup = { roundId: round.id, level, minutes: (summary.plannedMinutes || 30) as InterviewSetup['minutes'], personaId: persona.id, voice: false }
      const card = await requestScorecard(setup, turns, summary.hintsUsed ?? countHints(turns), summary.durationMinutes, round)
      onUpdate({ ...summary, incomplete: false, strengths: card.strengths, improvementAreas: card.improvements, recommendedRevisionTopics: card.recommendedTopics, overallScore: card.overall, verdict: card.verdict, summary: card.summary, dimensions: card.dimensions, modelAnswers: card.modelAnswers, nextSteps: card.nextSteps, rating: (Math.min(5, Math.max(1, Math.round(card.overall / 20))) || 1) as 1 | 2 | 3 | 4 | 5 })
      setRegen({ busy: false, error: null })
    } catch (err) {
      setRegen({ busy: false, error: err instanceof Error ? err.message : 'The scorecard could not be generated. Try again in a minute.' })
    }
  }

  return createPortal(
    <div className="fixed inset-0 z-[110] flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade">
      <button type="button" className="absolute inset-0 bg-black/55" aria-label="Close" onClick={onClose} />
      <div role="dialog" aria-modal="true" aria-labelledby="report-title" className="iv-report surface animate-slide-up">
        <div className="iv-report-head">
          <div className="flex items-start gap-4 min-w-0">
            {scored ? <ScoreRing score={summary.overallScore || 0} /> : <div className="iv-avatar" aria-hidden="true">{persona.name[0]}</div>}
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">Scorecard</p>
              <h2 id="report-title" className="text-xl sm:text-2xl font-display font-bold leading-tight">
                {round.label} · {summary.difficulty}
              </h2>
              <p className="text-xs text-muted-foreground mt-1">
                {new Date(summary.date).toLocaleString(undefined, { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })} · with {persona.name} · {summary.durationMinutes} min
                {summary.questionsAsked ? ` · ${summary.questionsAsked} question${summary.questionsAsked === 1 ? '' : 's'}` : ''}
                {summary.hintsUsed ? ` · ${summary.hintsUsed} hint${summary.hintsUsed === 1 ? '' : 's'}` : ''}
              </p>
              <div className="mt-2">
                <VerdictBadge verdict={summary.verdict} size="lg" />
              </div>
            </div>
          </div>
          <button type="button" className="iv-icon-btn" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="iv-report-body">
          {summary.summary && <p className={`iv-report-summary ${summary.incomplete ? 'is-muted' : ''}`}>{summary.summary}</p>}
          {canRegenerate && (
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" className="btn btn-primary btn-sm" onClick={() => void regenerate()} disabled={regen.busy}>
                {regen.busy ? 'Writing your scorecard…' : 'Generate the scorecard again'}
              </button>
              <span className="text-xs text-muted-foreground">Uses the saved transcript of this round; nothing is lost.</span>
              {regen.error && <p className="w-full text-sm text-destructive" role="alert">{regen.error}</p>}
            </div>
          )}

          {summary.dimensions && summary.dimensions.length > 0 && (
            <section>
              <h3>Dimensions</h3>
              <ul className="iv-dims">
                {summary.dimensions.map((d) => (
                  <li key={d.name}>
                    <div className="iv-dim-row">
                      <span className="font-semibold">{d.name}</span>
                      <span className="iv-dim-score">{d.score}/5</span>
                    </div>
                    <div className="iv-dim-bar" aria-hidden="true">
                      <span className={`is-${d.score >= 4 ? 'good' : d.score >= 3 ? 'ok' : 'bad'}`} style={{ width: `${(d.score / 5) * 100}%` }} />
                    </div>
                    {d.comment && <p className="text-sm text-muted-foreground mt-1">{d.comment}</p>}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {(summary.strengths.length > 0 || summary.improvementAreas.length > 0) && (
            <div className="grid gap-4 sm:grid-cols-2">
              {summary.strengths.length > 0 && (
                <section>
                  <h3 className="text-emerald-500">What went well</h3>
                  <ul className="iv-list">
                    {summary.strengths.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </section>
              )}
              {summary.improvementAreas.length > 0 && (
                <section>
                  <h3 className="text-amber-500">What to fix</h3>
                  <ul className="iv-list">
                    {summary.improvementAreas.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}

          {!isPro && onUpgrade && scored && <NextStepForFree summary={summary} onUpgrade={onUpgrade} />}

          {summary.modelAnswers && summary.modelAnswers.length > 0 && (
            <section>
              <h3>Model answers</h3>
              <div className="iv-answers">
                {summary.modelAnswers.map((m, i) => (
                  <div key={i} className={`iv-answer ${openAnswer === i ? 'is-open' : ''}`}>
                    <button type="button" onClick={() => setOpenAnswer(openAnswer === i ? null : i)} aria-expanded={openAnswer === i}>
                      <span>{m.question}</span>
                      <span aria-hidden="true">{openAnswer === i ? '−' : '+'}</span>
                    </button>
                    {openAnswer === i && (
                      <div className="iv-answer-body">
                        <div className="tutor-bubble prose-tiptap" dangerouslySetInnerHTML={{ __html: renderMarkdownRich(m.answer) }} />
                        <AnswerRetrySection question={m.question} modelAnswer={m.answer} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {(summary.recommendedRevisionTopics.length > 0 || (summary.nextSteps && summary.nextSteps.length > 0)) && (
            <div className="grid gap-4 sm:grid-cols-2">
              {summary.recommendedRevisionTopics.length > 0 && (
                <section>
                  <h3>Revise next</h3>
                  <div className="flex flex-wrap gap-2">
                    {summary.recommendedRevisionTopics.map((t, i) => {
                      const hit = onOpenTopic ? searchCurriculum(t, { limit: 1 })[0] : undefined
                      return hit && onOpenTopic ? (
                        <button
                          key={i}
                          type="button"
                          className="iv-chip is-link"
                          onClick={() => onOpenTopic(hit.ref.topic.id)}
                          title={`Open “${hit.ref.topic.title}” in ${hit.ref.track.title}`}
                        >
                          {t} →
                        </button>
                      ) : (
                        <span key={i} className="iv-chip">
                          {t}
                        </span>
                      )
                    })}
                  </div>
                </section>
              )}
              {summary.nextSteps && summary.nextSteps.length > 0 && (
                <section>
                  <h3>Before your next mock</h3>
                  <ol className="iv-list is-numbered">
                    {summary.nextSteps.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ol>
                </section>
              )}
            </div>
          )}

          <section>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowTranscript((v) => !v)} disabled={transcript === undefined}>
              {transcript === undefined ? 'Loading transcript…' : showTranscript ? 'Hide transcript' : `Show transcript${turns.length ? ` (${turns.length} turns)` : ''}`}
            </button>
            {showTranscript && (
              <div className="iv-transcript is-static mt-3">
                {turns.length === 0 && <p className="text-sm text-muted-foreground">The transcript for this session is not on this device.</p>}
                {turns.map((t, i) => (
                  <div key={i} className={`iv-turn ${t.role === 'candidate' ? 'is-candidate' : 'is-interviewer'}`}>
                    <span className="iv-turn-who">{t.role === 'candidate' ? 'You' : persona.name}</span>
                    {t.role === 'interviewer' ? (
                      <div className="iv-bubble tutor-bubble prose-tiptap" dangerouslySetInnerHTML={{ __html: renderMarkdownRich(t.content) }} />
                    ) : (
                      <div className="iv-bubble">
                        {t.content && <p className="whitespace-pre-wrap">{t.content}</p>}
                        {(t.code || t.diagram) && (
                          <pre className="iv-code">
                            <code>{t.code || t.diagram}</code>
                          </pre>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <div className="iv-report-foot">
          {!isPro && onUpgrade && scored ? (
            <button type="button" className="btn btn-primary" onClick={onUpgrade}>
              Practise again now
            </button>
          ) : (
            onRetake && (
              <button type="button" className="btn btn-primary" onClick={onRetake}>
                Retake this round
              </button>
            )
          )}
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
