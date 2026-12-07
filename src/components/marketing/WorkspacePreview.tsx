'use client'

import { useState } from 'react'
import { Check, Circle } from 'lucide-react'

type PreviewTab = 'schedule' | 'scorecard' | 'jobfit'

const INITIAL_TASKS = [
  {
    id: 'dsa',
    title: 'Sliding Window & Monotonic Queue',
    meta: 'Java · 4 worked examples · 6-language runner',
    duration: '25 min',
  },
  {
    id: 'hld',
    title: 'Design a Distributed Rate Limiter',
    meta: 'Token bucket · Redis Lua · sequence diagram',
    duration: '35 min',
  },
  {
    id: 'warroom',
    title: 'Backend Engineer II — Battle Plan',
    meta: 'Concurrency & API idempotency review',
    duration: '20 min',
  },
]

const SCORECARD_DIMS = [
  { label: 'Algorithmic Rigor & Complexity', score: 90, status: 'Strong' },
  { label: 'System Trade-offs & Partitioning', score: 84, status: 'Strong' },
  { label: 'Edge-Case & Failure Handling', score: 78, status: 'Solid' },
  { label: 'Communication & Pacing', score: 86, status: 'Strong' },
]

/** Clean product preview showing Today schedule, Mock Scorecard, and Resume Match. */
export default function WorkspacePreview() {
  const [tab, setTab] = useState<PreviewTab>('schedule')
  const [completed, setCompleted] = useState<Record<string, boolean>>({ dsa: true })

  const toggleTask = (id: string) => {
    setCompleted((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const doneCount = INITIAL_TASKS.filter((t) => Boolean(completed[t.id])).length

  return (
    <figure className="lp-workspace-preview" aria-label="Prep workspace preview">
      <div className="lp-preview-toolbar">
        <div className="lp-preview-tabs" role="tablist" aria-label="Workspace preview views">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'schedule'}
            className={`lp-preview-tab ${tab === 'schedule' ? 'is-active' : ''}`}
            onClick={() => setTab('schedule')}
          >
            Daily plan
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'scorecard'}
            className={`lp-preview-tab ${tab === 'scorecard' ? 'is-active' : ''}`}
            onClick={() => setTab('scorecard')}
          >
            Mock scorecard
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'jobfit'}
            className={`lp-preview-tab ${tab === 'jobfit' ? 'is-active' : ''}`}
            onClick={() => setTab('jobfit')}
          >
            Resume fit
          </button>
        </div>
      </div>

      {tab === 'schedule' && (
        <div className="lp-preview-content" role="tabpanel">
          <div className="lp-preview-goal">
            <div>
              <span>Day 14 of 90</span>
              <strong>Senior Backend Engineer Roadmap</strong>
            </div>
            <span className="lp-preview-pill">2h / day</span>
          </div>

          <div className="lp-preview-section">
            <strong>Today&apos;s blocks</strong>
            <span>{doneCount} of {INITIAL_TASKS.length} done</span>
          </div>

          <div className="lp-preview-list">
            {INITIAL_TASKS.map((t) => {
              const isDone = Boolean(completed[t.id])
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => toggleTask(t.id)}
                  className={`lp-preview-task ${isDone ? 'is-complete' : ''}`}
                  aria-pressed={isDone}
                >
                  <span className="lp-preview-check" aria-hidden="true">
                    {isDone ? <Check size={15} /> : <Circle size={15} />}
                  </span>
                  <div className="lp-preview-task-text">
                    <strong>{t.title}</strong>
                    <span>{t.meta} · {t.duration}</span>
                  </div>
                </button>
              )
            })}
          </div>

          <div className="lp-preview-footer" style={{ marginTop: '0.9rem' }}>
            <span>Spaced repetition: 4 flashcards due</span>
            <span>Interactive checklist</span>
          </div>
        </div>
      )}

      {tab === 'scorecard' && (
        <div className="lp-preview-content" role="tabpanel">
          <div className="lp-preview-score-head">
            <div>
              <span className="lp-preview-meta-label">L5 System Design · 45 min</span>
              <h3 className="lp-preview-heading">Distributed Notification Pipeline</h3>
            </div>
            <span className="lp-preview-verdict-text">Hire · 85/100</span>
          </div>

          <div className="lp-preview-rubric">
            {SCORECARD_DIMS.map((d) => (
              <div key={d.label} className="lp-preview-rubric-row">
                <div className="lp-preview-rubric-top">
                  <span>{d.label}</span>
                  <strong>{d.score}%</strong>
                </div>
                <div className="lp-preview-bar">
                  <span style={{ width: `${d.score}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="lp-preview-note">
            <span className="lp-preview-note-label">Reviewer note</span>
            <p>
              Solid idempotency keys and dead-letter queue backoff. Next drill: estimate Redis memory overhead at 50k writes/sec.
            </p>
          </div>
        </div>
      )}

      {tab === 'jobfit' && (
        <div className="lp-preview-content" role="tabpanel">
          <div className="lp-preview-score-head">
            <div>
              <span className="lp-preview-meta-label">Backend Engineer II · Bengaluru</span>
              <h3 className="lp-preview-heading">Resume vs. Job Description</h3>
            </div>
            <span className="lp-preview-verdict-text">88% match</span>
          </div>

          <div className="lp-preview-fit-grid">
            <div className="lp-preview-fit-box">
              <span>Confirmed in resume</span>
              <ul>
                <li>Go &amp; Java API throughput</li>
                <li>PostgreSQL partitioning</li>
                <li>Kafka consumer idempotency</li>
              </ul>
            </div>
            <div className="lp-preview-fit-box is-gap">
              <span>2 gaps added to plan</span>
              <ul>
                <li>Kubernetes HPA custom metrics</li>
                <li>Multi-region failover notes</li>
              </ul>
            </div>
          </div>

          <div className="lp-preview-footer" style={{ marginTop: '0.9rem' }}>
            <span>3 STAR bullet rewrites ready</span>
            <span>7-day plan generated</span>
          </div>
        </div>
      )}
    </figure>
  )
}
