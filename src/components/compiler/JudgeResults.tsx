import { useEffect, useState } from 'react'
import type { JudgeMode, JudgeResponse } from '../../lib/judge/client'
import { BILLING_REQUIRED_EVENT } from '../../lib/aiGatewayClient'

const VERDICT_TONE: Record<JudgeResponse['verdict'], 'ok' | 'err'> = {
  Accepted: 'ok',
  'Wrong Answer': 'err',
  'Runtime Error': 'err',
  'Time Limit Exceeded': 'err',
  'Memory Limit Exceeded': 'err',
  'Compile Error': 'err',
}

function summaryLine(r: JudgeResponse): string {
  if (r.verdict === 'Compile Error') return 'Your code did not compile. Fix the first error below; later errors often disappear with it.'
  if (r.lockedHidden && r.verdict === 'Accepted') return `All ${r.total} example${r.total === 1 ? '' : 's'} passed. ${r.lockedHidden} hidden tests with edge cases and large inputs have not run yet.`
  if (r.verdict === 'Accepted') {
    if (r.mode === 'submit') return `All ${r.total} tests passed, including ${r.hiddenTotal} hidden tests with edge cases and large inputs.${r.slowestMs !== null ? ` Slowest test: ${r.slowestMs < 1 ? '<1' : Math.round(r.slowestMs)} ms.` : ''}`
    return `All ${r.total} example${r.total === 1 ? '' : 's'} passed. Submit to run the hidden tests too: edge cases and large inputs.`
  }
  if (r.verdict === 'Time Limit Exceeded') return `${r.passed} of ${r.total} tests passed before the run was stopped for taking too long. Look for a faster approach.`
  if (r.verdict === 'Memory Limit Exceeded') return `${r.passed} of ${r.total} tests passed before the program ran out of memory (512 MB). Look for a data structure that grows too large, or recursion that never stops.`
  if (r.verdict === 'Runtime Error') return `${r.passed} of ${r.total} tests passed. Your code threw an error on the case below.`
  return `${r.passed} of ${r.total} tests passed. The first failing case is below.`
}

function Field({ label, value, tone }: { label: string; value: string; tone?: 'ok' | 'err' }) {
  return (
    <div className="judge-field">
      <p className={`runner-label ${tone === 'err' ? 'is-err' : ''}`}>{label}</p>
      <pre className={`judge-value ${tone ? `is-${tone}` : ''}`}>{value}</pre>
    </div>
  )
}

/** Test results for a coding problem: verdict, case tabs, and the inputs and outputs of the selected case. */
export default function JudgeResults({ report, running, runningMode, error }: { report: JudgeResponse | null; running: boolean; runningMode: JudgeMode; error: string | null }) {
  const firstFail = report ? Math.max(0, report.cases.findIndex((c) => !c.passed)) : 0
  const [selected, setSelected] = useState(firstFail)
  useEffect(() => setSelected(firstFail), [report, firstFail])

  if (running) {
    return (
      <p className="runner-muted">
        {runningMode === 'submit' ? 'Running every test, including the hidden ones…' : 'Running your code against the examples…'} This takes a few seconds.
      </p>
    )
  }
  if (error) return <pre className="runner-line is-err">{error}</pre>
  if (!report) {
    return (
      <p className="runner-muted">
        <kbd>Run</kbd> checks the examples (<kbd>Ctrl</kbd>+<kbd>Enter</kbd>). <kbd>Submit</kbd> runs every test, hidden edge cases included, like the real judge (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Enter</kbd>).
      </p>
    )
  }
  const tone = VERDICT_TONE[report.verdict]
  const c = report.cases[selected]
  const noneRan = report.cases.every((x) => x.output === null && !x.error)
  return (
    <div className="judge">
      <div className={`judge-verdict is-${tone}`} role="status">
        <strong>{report.lockedHidden && report.verdict === 'Accepted' ? 'Examples passed' : report.verdict}</strong>
        <span>{summaryLine(report)}</span>
      </div>
      {Boolean(report.lockedHidden) && (
        <div className="judge-locked" role="note">
          <p>
            <strong>Hidden tests catch what the examples miss</strong>: empty inputs, duplicates, the largest sizes. You have used today&apos;s free
            submission, so only the examples ran. Your next free submission is tomorrow; a pass runs every test on every submission.
          </p>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => window.dispatchEvent(new Event(BILLING_REQUIRED_EVENT))}>
            Run the hidden tests now
          </button>
        </div>
      )}
      {report.freePlan && report.mode === 'submit' && <p className="runner-muted judge-free-note">That was today&apos;s free full submission. Runs on the examples stay free.</p>}
      {report.verdict === 'Compile Error' && <pre className="runner-line is-err judge-compile">{report.compileError}</pre>}
      {report.verdict !== 'Compile Error' && report.cases.length > 0 && (
        <>
          <div className="judge-tabs" role="tablist" aria-label="Test cases">
            {report.cases.map((x, i) => (
              <button key={x.index} type="button" role="tab" aria-selected={i === selected} className={`judge-tab ${i === selected ? 'is-active' : ''} ${x.passed ? 'is-ok' : 'is-err'}`} onClick={() => setSelected(i)}>
                <span aria-hidden="true">{x.passed ? '✓' : '✕'}</span> {x.visible ? `Case ${report.cases.filter((y) => y.visible).indexOf(x) + 1}` : 'Hidden test'}
                <span className="sr-only">{x.passed ? ' passed' : ' failed'}</span>
              </button>
            ))}
            {report.mode === 'submit' && report.hiddenTotal > 0 && (
              <span className="judge-hidden">
                Hidden tests: {report.hiddenPassed}/{report.hiddenTotal} passed
              </span>
            )}
          </div>
          {c && (
            <div className="judge-case" role="tabpanel">
              <Field label="Input" value={c.input} />
              {c.error ? <Field label="Error" value={c.error} tone="err" /> : c.output !== null && <Field label="Your output" value={c.output} tone={c.passed ? 'ok' : 'err'} />}
              <Field label="Expected" value={c.expected} />
              {c.stdout && <Field label="What your code printed" value={c.stdout} />}
              {c.ms !== null && <p className="judge-time">{c.ms < 1 ? 'under 1 ms' : `${c.ms.toFixed(c.ms < 10 ? 1 : 0)} ms`} for this case</p>}
            </div>
          )}
        </>
      )}
      {noneRan && report.stderr && report.verdict !== 'Compile Error' && <Field label="Error output" value={report.stderr} tone="err" />}
      {!c?.error && !noneRan && report.stderr && report.verdict !== 'Accepted' && report.verdict !== 'Compile Error' && <Field label="Error output" value={report.stderr} tone="err" />}
    </div>
  )
}
