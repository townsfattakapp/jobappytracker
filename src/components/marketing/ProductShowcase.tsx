'use client'

import { useState } from 'react'

type PillarId = 'warroom' | 'lab' | 'mock'

const PILLARS: { id: PillarId; label: string }[] = [
  { id: 'warroom', label: 'Resume Fit' },
  { id: 'lab', label: 'Code & HLD Lab' },
  { id: 'mock', label: 'Voice Mock' },
]

/** Compact 3-tab preview showing core engineering prep workflows. */
export default function ProductShowcase() {
  const [active, setActive] = useState<PillarId>('warroom')

  return (
    <div className="lp-showcase">
      <div className="lp-showcase-tabs" role="tablist" aria-label="Core workflows">
        {PILLARS.map((p) => {
          const isOn = active === p.id
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={isOn}
              className={`lp-showcase-tab ${isOn ? 'is-active' : ''}`}
              onClick={() => setActive(p.id)}
            >
              {p.label}
            </button>
          )
        })}
      </div>

      <div className="lp-showcase-stage" role="tabpanel">
        {active === 'warroom' && (
          <div className="lp-stage-grid">
            <div className="lp-stage-explain">
              <h3>Catch ATS gaps before applying.</h3>
              <p>
                Compare your resume directly against live company openings and rewrite weak bullets into concrete STAR impact without inventing skills.
              </p>
              <a href="/app?mode=signup" className="lp-text-cta">
                Try free resume check →
              </a>
            </div>
            <div className="lp-stage-card">
              <div className="lp-stage-card-head">
                <span>Backend Engineer II</span>
                <span className="lp-stage-status">88% match</span>
              </div>
              <div className="lp-diff-block">
                <div className="lp-diff-row is-warn">
                  <strong>Before</strong>
                  <p>&ldquo;Worked on backend APIs and improved database performance.&rdquo;</p>
                </div>
                <div className="lp-diff-row is-ok">
                  <strong>After</strong>
                  <p>&ldquo;Re-architected order ingestion in Java and Kafka, cutting p99 latency from 420ms to 68ms at 12k req/s.&rdquo;</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {active === 'lab' && (
          <div className="lp-stage-grid">
            <div className="lp-stage-explain">
              <h3>Read, run code, and map architectures together.</h3>
              <p>
                Every track explains concepts in your primary language with a built-in 6-language runner, editable HLD diagrams, and 3/7/14-day review.
              </p>
              <a href="/app?mode=signup" className="lp-text-cta">
                Preview sample tracks →
              </a>
            </div>
            <div className="lp-stage-card">
              <div className="lp-stage-card-head">
                <span className="font-mono text-xs">RateLimiter.java</span>
                <span className="lp-stage-status">Passed · 14ms</span>
              </div>
              <pre className="lp-code-preview">
                <code>{`boolean allowRequest(String userId, long nowMs) {
  Bucket b = store.computeIfAbsent(userId, k -> new Bucket(cap, nowMs));
  double tokens = Math.min(cap, b.tokens + (nowMs - b.lastMs) * ratePerMs);
  if (tokens < 1.0) return false;
  b.tokens = tokens - 1.0;
  return true;
}`}</code>
              </pre>
            </div>
          </div>
        )}

        {active === 'mock' && (
          <div className="lp-stage-grid">
            <div className="lp-stage-explain">
              <h3>Practice live follow-ups out loud.</h3>
              <p>
                Rehearse DSA, HLD, and behavioral rounds with adaptive follow-up questions and a structured scorecard before your real loop.
              </p>
              <a href="/app?mode=signup" className="lp-text-cta">
                Try a 15-min preview mock →
              </a>
            </div>
            <div className="lp-stage-card">
              <div className="lp-stage-card-head">
                <span>L5 System Design Mock</span>
                <span className="lp-stage-status">Hire · 86/100</span>
              </div>
              <div className="lp-score-bars">
                {[
                  ['Scalability & Partitioning', '90%'],
                  ['API & Schema Design', '88%'],
                  ['Failure Modes & Trade-offs', '78%'],
                ].map(([label, pct]) => (
                  <div key={label} className="lp-score-row">
                    <div>
                      <span>{label}</span>
                      <strong>{pct}</strong>
                    </div>
                    <div className="lp-score-track">
                      <span style={{ width: pct }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
