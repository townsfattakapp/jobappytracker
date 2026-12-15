import { useMemo, useState } from 'react'
import { AlertTriangle, CalendarCheck, ChevronLeft, ChevronRight, Flag, Play } from 'lucide-react'
import type { Goal, RoadmapDay, StudyTask } from '../../types'
import { formatMinutes, monthGrid, shiftDay, todayKey, weekOf, type PlanStats, type TimelineRow } from '../../lib/learningProgress'

export type DayState = 'Empty' | 'Rest' | 'Planned' | 'Partial' | 'Completed' | 'Overdue'

export const DAY_STATE_LABEL: Record<DayState, string> = {
  Planned: 'Planned',
  Partial: 'Started',
  Completed: 'Done',
  Overdue: 'Missed',
  Rest: 'Day off',
  Empty: 'Nothing planned',
}

const fmtDate = (key: string, opts: Intl.DateTimeFormatOptions) => new Date(`${key}T12:00:00`).toLocaleDateString(undefined, opts)
/** "12 Dec", plus the year when it is not this year. */
const shortDate = (key: string) =>
  fmtDate(key, { day: 'numeric', month: 'short', year: key.slice(0, 4) !== todayKey().slice(0, 4) ? 'numeric' : undefined })

/** Colour key used under the calendar and the table. */
export function DayLegend() {
  return (
    <ul className="plan-legend" aria-label="Colour key">
      {(['Planned', 'Partial', 'Completed', 'Overdue', 'Rest'] as DayState[]).map((s) => (
        <li key={s}>
          <span className={`plan-swatch is-${s.toLowerCase()}`} aria-hidden="true" /> {DAY_STATE_LABEL[s]}
        </li>
      ))}
    </ul>
  )
}

/** The goal at a glance: how far along, what is next, whether it is on track and when it ends. */
export function PlanOverview({
  goal,
  goals,
  stats,
  nextTitle,
  compact,
  onGoal,
  onCreate,
  onContinue,
  onShowMissed,
  missedLabel = 'See what you missed',
}: {
  goal: Goal
  goals: Goal[]
  stats: PlanStats
  nextTitle?: string
  compact?: boolean
  onGoal: (id: string) => void
  onCreate: () => void
  onContinue?: () => void
  onShowMissed?: () => void
  missedLabel?: string
}) {
  const today = todayKey()
  const name = goal.name || goal.targetRole || 'My study plan'
  const ended = stats.endDate < today
  return (
    <section className={`plan-overview ${compact ? 'is-compact' : ''}`} aria-label="Your goal at a glance">
      <div className="plan-overview-head">
        <div className="min-w-0">
          <p className="plan-kicker">Your goal</p>
          <h2 className="plan-goal-name">{name}</h2>
          {goal.targetRole && goal.name && goal.name !== goal.targetRole && <p className="plan-goal-role">Aiming for {goal.targetRole}</p>}
        </div>
        <div className="plan-overview-tools">
          {goals.length > 1 && (
            <label className="plan-goal-switch">
              <span className="sr-only">Switch goal</span>
              <select className="input-field !py-1.5 text-sm" value={goal.id} onChange={(e) => onGoal(e.target.value)} aria-label="Switch goal">
                {goals.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name || g.targetRole}
                    {g.status !== 'Active' ? ` (${g.status.toLowerCase()})` : ''}
                  </option>
                ))}
              </select>
            </label>
          )}
          <button type="button" className="btn btn-ghost btn-sm" onClick={onCreate}>
            New goal
          </button>
        </div>
      </div>

      <dl className="plan-stats">
        <div className="plan-stat is-wide">
          <dt>Overall progress</dt>
          <dd>
            <strong>{stats.percent}%</strong>
            <span>
              {stats.doneTasks} of {stats.totalTasks} tasks done
            </span>
          </dd>
          <div className="plan-bar" aria-hidden="true">
            <span style={{ width: `${stats.percent}%` }} />
          </div>
        </div>
        <div className="plan-stat">
          <dt>Today</dt>
          <dd>
            <strong>
              {stats.todayDone}/{stats.todayTasks}
            </strong>
            <span>{stats.todayTasks ? (stats.todayDone === stats.todayTasks ? 'all done' : 'tasks done') : 'nothing planned'}</span>
          </dd>
        </div>
        <div className={`plan-stat ${stats.overdueTasks ? 'is-warn' : 'is-good'}`}>
          <dt>Pace</dt>
          <dd>
            {stats.overdueTasks ? (
              <>
                <strong>
                  <AlertTriangle size={16} aria-hidden="true" /> {stats.overdueTasks} behind
                </strong>
                <span>unfinished from past days</span>
              </>
            ) : (
              <>
                <strong>
                  <CalendarCheck size={16} aria-hidden="true" /> On track
                </strong>
                <span>nothing missed</span>
              </>
            )}
          </dd>
        </div>
        <div className="plan-stat">
          <dt>{ended ? 'Ended' : 'Finishes'}</dt>
          <dd>
            <strong>
              <Flag size={15} aria-hidden="true" /> {fmtDate(stats.endDate, { day: 'numeric', month: 'short', year: stats.endDate.slice(0, 4) !== today.slice(0, 4) ? 'numeric' : undefined })}
            </strong>
            <span>{ended ? 'add more days or a new goal' : `${stats.daysLeft} day${stats.daysLeft === 1 ? '' : 's'} left · ${formatMinutes(stats.remainingMinutes)} of study`}</span>
          </dd>
        </div>
      </dl>

      {(onContinue && stats.next) || (stats.overdueTasks > 0 && onShowMissed) ? (
        <div className="plan-overview-actions">
          {onContinue && stats.next && (
            <button type="button" className="btn btn-primary inline-flex items-center gap-2 plan-continue" onClick={onContinue}>
              <Play size={15} aria-hidden="true" />
              <span className="truncate">
                {stats.next.date < today ? 'Catch up' : stats.next.date === today ? 'Continue' : 'Start early'}: {nextTitle || stats.next.task.title}
              </span>
            </button>
          )}
          {stats.overdueTasks > 0 && onShowMissed && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={onShowMissed}>
              {missedLabel}
            </button>
          )}
        </div>
      ) : null}
    </section>
  )
}

/** Week strip or month grid of days, each coloured by its state. */
export function PlanCalendar({
  mode,
  onMode,
  selected,
  onSelect,
  dayFor,
  stateOf,
  inPlan,
}: {
  mode: 'week' | 'month'
  onMode: (m: 'week' | 'month') => void
  selected: string
  onSelect: (date: string) => void
  dayFor: (date: string) => RoadmapDay
  stateOf: (day: RoadmapDay) => DayState
  inPlan: (date: string) => boolean
}) {
  const today = todayKey()
  const week = weekOf(selected)
  const grid = monthGrid(selected)
  const step = (dir: 1 | -1) => {
    if (mode === 'week') onSelect(shiftDay(selected, dir * 7))
    else {
      const d = new Date(`${selected}T12:00:00`)
      d.setDate(1)
      d.setMonth(d.getMonth() + dir)
      onSelect(todayKey(d))
    }
  }
  const title =
    mode === 'week'
      ? `${fmtDate(week[0], { day: 'numeric', month: 'short' })} – ${fmtDate(week[6], { day: 'numeric', month: 'short', year: 'numeric' })}`
      : fmtDate(selected, { month: 'long', year: 'numeric' })

  const cell = (date: string, small: boolean) => {
    const day = dayFor(date)
    const state = inPlan(date) || day.tasks.length ? stateOf(day) : 'Empty'
    const done = day.tasks.filter((t) => t.status === 'Completed').length
    const label = `${fmtDate(date, { weekday: 'long', day: 'numeric', month: 'long' })}: ${DAY_STATE_LABEL[state]}${day.tasks.length ? `, ${done} of ${day.tasks.length} tasks done` : ''}`
    return (
      <button
        key={date}
        type="button"
        className={`plan-day is-${state.toLowerCase()} ${date === selected ? 'is-selected' : ''} ${date === today ? 'is-today' : ''} ${small ? 'is-small' : ''} ${inPlan(date) ? '' : 'is-outside'}`}
        aria-pressed={date === selected}
        aria-label={label}
        onClick={() => onSelect(date)}
      >
        {!small && <span className="plan-day-wd">{fmtDate(date, { weekday: 'short' })}</span>}
        <span className="plan-day-num">{Number(date.slice(8))}</span>
        {!small && <span className="plan-day-state">{date === today ? 'Today' : DAY_STATE_LABEL[state]}</span>}
        {day.tasks.length > 0 && (
          <span className="plan-day-bar" aria-hidden="true">
            <span style={{ width: `${(done / day.tasks.length) * 100}%` }} />
          </span>
        )}
      </button>
    )
  }

  return (
    <div className="plan-calendar">
      <div className="plan-cal-head">
        <div className="plan-cal-nav">
          <button type="button" className="plan-icon-btn" onClick={() => step(-1)} aria-label={mode === 'week' ? 'Previous week' : 'Previous month'}>
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <h3 className="plan-cal-title" aria-live="polite">
            {title}
          </h3>
          <button type="button" className="plan-icon-btn" onClick={() => step(1)} aria-label={mode === 'week' ? 'Next week' : 'Next month'}>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
          {selected !== today && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => onSelect(today)}>
              Today
            </button>
          )}
        </div>
        <div className="view-toggle" role="group" aria-label="Calendar size">
          <button type="button" aria-pressed={mode === 'week'} onClick={() => onMode('week')}>
            Week
          </button>
          <button type="button" aria-pressed={mode === 'month'} onClick={() => onMode('month')}>
            Month
          </button>
        </div>
      </div>
      {mode === 'week' ? (
        <div className="plan-week">{week.map((d) => cell(d, false))}</div>
      ) : (
        <div className="plan-month" role="grid" aria-label={title}>
          <div className="plan-month-row is-head" role="row">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <span key={d} role="columnheader">
                {d}
              </span>
            ))}
          </div>
          {grid.map((row, i) => (
            <div key={i} className="plan-month-row" role="row">
              {row.map((d, j) => (d ? <div key={d} role="gridcell">{cell(d, true)}</div> : <div key={`blank-${j}`} role="gridcell" className="plan-day-blank" />))}
            </div>
          ))}
        </div>
      )}
      <DayLegend />
    </div>
  )
}

/** A bar per track across the plan's dates, filled by how much of it is done, with a line for today. */
export function PlanTimeline({ rows, start, end, onPick }: { rows: TimelineRow[]; start: string; end: string; onPick?: (date: string) => void }) {
  const today = todayKey()
  const t0 = Date.parse(`${start}T12:00:00`)
  const span = Math.max(1, Date.parse(`${end}T12:00:00`) - t0)
  const pct = (key: string) => Math.min(100, Math.max(0, ((Date.parse(`${key}T12:00:00`) - t0) / span) * 100))
  const ticks = useMemo(() => {
    const out: { key: string; label: string }[] = []
    const days = span / 86400000
    const d = new Date(`${start}T12:00:00`)
    if (days <= 45) {
      d.setDate(d.getDate() - d.getDay())
      while (todayKey(d) <= end) {
        if (todayKey(d) >= start) out.push({ key: todayKey(d), label: d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) })
        d.setDate(d.getDate() + 7)
      }
    } else {
      d.setDate(1)
      const stepMonths = days > 400 ? 3 : days > 200 ? 2 : 1
      while (todayKey(d) <= end) {
        if (todayKey(d) >= start) out.push({ key: todayKey(d), label: d.toLocaleDateString(undefined, { month: 'short', year: d.getMonth() === 0 ? '2-digit' : undefined }) })
        d.setMonth(d.getMonth() + stepMonths)
      }
    }
    return out
  }, [start, end, span])
  if (!rows.length)
    return <p className="plan-empty-note">Nothing is scheduled yet. Once your tracks are on the calendar, each one shows here as a bar from its first to its last day.</p>
  const todayIn = today >= start && today <= end
  return (
    <div className="plan-timeline">
      <p className="plan-muted">Each bar runs from a track’s first scheduled day to its last. The darker part is what you have finished.</p>
      <div className="plan-tl-grid">
        <div className="plan-tl-axis" aria-hidden="true">
          <span className="plan-tl-label-col" />
          <div className="plan-tl-scale">
            {ticks.map((t) => (
              <span key={t.key} style={{ left: `${pct(t.key)}%` }}>
                {t.label}
              </span>
            ))}
          </div>
        </div>
        <ul className="plan-tl-rows">
          {rows.map((row) => {
            const left = pct(row.start)
            const width = Math.max(1.5, pct(row.end) - left + (100 / (span / 86400000 + 1)))
            const done = row.total ? Math.round((row.done / row.total) * 100) : 0
            return (
              <li key={row.key} className="plan-tl-row">
                <span className="plan-tl-label">
                  <span className="plan-tl-name">
                    {row.icon && <span aria-hidden="true">{row.icon}</span>}
                    <span>{row.label}</span>
                  </span>
                  <small>
                    {row.done}/{row.total} tasks · {shortDate(row.start)} – {shortDate(row.end)}
                  </small>
                </span>
                <div className="plan-tl-lane">
                  {ticks.map((t) => (
                    <i key={t.key} className="plan-tl-tick" style={{ left: `${pct(t.key)}%` }} aria-hidden="true" />
                  ))}
                  {todayIn && <i className="plan-tl-today" style={{ left: `${pct(today)}%` }} aria-hidden="true" />}
                  <button
                    type="button"
                    className={`plan-tl-bar ${done === 100 ? 'is-complete' : ''}`}
                    style={{ left: `${left}%`, width: `${Math.min(100 - left, width)}%` }}
                    onClick={() => onPick?.(row.start < today && row.end >= today ? today : row.start)}
                    aria-label={`${row.label}: ${done}% done, from ${fmtDate(row.start, { day: 'numeric', month: 'long' })} to ${fmtDate(row.end, { day: 'numeric', month: 'long' })}. Open that day.`}
                  >
                    <span style={{ width: `${done}%` }} />
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
        {todayIn && (
          <p className="plan-tl-today-key">
            <i aria-hidden="true" /> Today
          </p>
        )}
      </div>
    </div>
  )
}

type TableFilter = 'upcoming' | 'missed' | 'done' | 'all'

/** Every planned day as a row: date, what is on it, progress and state. */
export function PlanTable({
  days,
  stateOf,
  topicTitle,
  onPick,
  initialFilter = 'upcoming',
}: {
  days: RoadmapDay[]
  stateOf: (day: RoadmapDay) => DayState
  topicTitle: (task: StudyTask) => string
  onPick: (date: string) => void
  initialFilter?: TableFilter
}) {
  const today = todayKey()
  const [filter, setFilter] = useState<TableFilter>(initialFilter)
  const [limit, setLimit] = useState(21)
  const withTasks = days.filter((d) => d.tasks.length)
  const rows = withTasks.filter((d) => {
    const state = stateOf(d)
    if (filter === 'upcoming') return d.date.slice(0, 10) >= today
    if (filter === 'missed') return state === 'Overdue'
    if (filter === 'done') return state === 'Completed'
    return true
  })
  const counts = {
    upcoming: withTasks.filter((d) => d.date.slice(0, 10) >= today).length,
    missed: withTasks.filter((d) => stateOf(d) === 'Overdue').length,
    done: withTasks.filter((d) => stateOf(d) === 'Completed').length,
    all: withTasks.length,
  }
  return (
    <div className="plan-table-block">
      <div className="field-chips" role="group" aria-label="Show days">
        {(
          [
            ['upcoming', 'Coming up'],
            ['missed', 'Missed'],
            ['done', 'Done'],
            ['all', 'All days'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => {
              setFilter(id)
              setLimit(21)
            }}
          >
            {label} <span className="plan-chip-count">{counts[id]}</span>
          </button>
        ))}
      </div>
      {rows.length === 0 ? (
        <p className="plan-empty-note">{filter === 'missed' ? 'Nothing missed. Well kept.' : filter === 'done' ? 'No day is fully done yet.' : 'No days to show.'}</p>
      ) : (
        <div className="track-table-wrap">
          <table className="track-table plan-table">
            <caption className="sr-only">Your study days</caption>
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Day</th>
                <th scope="col">What you study</th>
                <th scope="col">Tasks</th>
                <th scope="col">Time</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, limit).map((d) => {
                const date = d.date.slice(0, 10)
                const state = stateOf(d)
                const done = d.tasks.filter((t) => t.status === 'Completed').length
                const minutes = d.tasks.reduce((n, t) => n + t.estDurationMinutes, 0)
                const topics = Array.from(new Set(d.tasks.map(topicTitle)))
                return (
                  <tr key={d.id} className={date === today ? 'is-today' : ''}>
                    <td className="whitespace-nowrap">
                      <button type="button" className="track-table-topic" onClick={() => onPick(date)}>
                        {fmtDate(date, { weekday: 'short', day: 'numeric', month: 'short' })}
                      </button>
                      {date === today && <span className="plan-today-tag">Today</span>}
                    </td>
                    <td className="track-table-num">{d.dayNumber}</td>
                    <td className="plan-table-topics">
                      {topics.slice(0, 3).join(' · ')}
                      {topics.length > 3 ? ` · +${topics.length - 3} more` : ''}
                    </td>
                    <td className="whitespace-nowrap">
                      {done}/{d.tasks.length}
                    </td>
                    <td className="whitespace-nowrap">{formatMinutes(minutes)}</td>
                    <td>
                      <span className={`plan-state is-${state.toLowerCase()}`}>{DAY_STATE_LABEL[state]}</span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
      {rows.length > limit && (
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setLimit((n) => n + 21)}>
          Show {Math.min(21, rows.length - limit)} more days
        </button>
      )}
    </div>
  )
}
