import type { CurriculumCategory, CurriculumTopic, CurriculumTrack, Goal, KnowledgeWorkspace, RoadmapDay, StudyTask } from '../types'

/**
 * Plain progress numbers for the study plan, learning tracks and lesson pages.
 * Everything here is a pure function of the learner's goals, roadmap and topic
 * workspaces, so the pages agree with each other and it can be tested without a browser.
 */

export type TopicState = 'new' | 'learning' | 'done'

const dayKey = (value?: string | null) => (value ?? '').slice(0, 10)

/** Local calendar date as YYYY-MM-DD. */
export function todayKey(now = new Date()): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

export function shiftDay(key: string, n: number): string {
  const d = new Date(`${dayKey(key)}T12:00:00`)
  d.setDate(d.getDate() + n)
  return todayKey(d)
}

/** Every topic of a track in curriculum order, with the section (category) it sits in. */
export function trackOutline(track: CurriculumTrack): { category: CurriculumCategory; topics: CurriculumTopic[] }[] {
  return (track.levels || []).flatMap((level) =>
    (level.categories || []).map((category) => ({ category, topics: (category.modules || []).flatMap((m) => m.topics || []) })),
  )
}

/**
 * Where the learner stands on each topic, from two sources: the status they set on the topic page,
 * and the study-plan tasks they ticked off. A concept page rolls up into its topic.
 */
export function topicStates(workspaces: KnowledgeWorkspace[], roadmap: RoadmapDay[], conceptToTopic?: (id: string) => string | undefined): Map<string, TopicState> {
  const states = new Map<string, TopicState>()
  const raise = (id: string | undefined, state: TopicState) => {
    if (!id) return
    const current = states.get(id)
    if (current === 'done' || (current === 'learning' && state === 'new')) return
    states.set(id, state)
  }
  for (const ws of workspaces) {
    if (ws.questionId) continue
    const id = conceptToTopic?.(ws.topicId) ?? ws.topicId
    const isConcept = id !== ws.topicId
    if (ws.learningStatus === 'Mastered') raise(id, isConcept ? 'learning' : 'done')
    else if (ws.learningStatus !== 'Not Started' || ws.notes.length || ws.examples.length) raise(id, 'learning')
  }
  const byTopic = new Map<string, StudyTask[]>()
  for (const day of roadmap)
    for (const task of day.tasks) {
      if (!task.topicId || task.activity === 'Revise Topic') continue
      const list = byTopic.get(task.topicId) || []
      list.push(task)
      byTopic.set(task.topicId, list)
    }
  for (const [id, tasks] of byTopic) {
    if (tasks.every((t) => t.status === 'Completed' || t.status === 'Skipped') && tasks.some((t) => t.status === 'Completed')) raise(id, 'done')
    else if (tasks.some((t) => t.status === 'Completed' || t.status === 'InProgress')) raise(id, 'learning')
  }
  return states
}

export interface TrackProgress {
  total: number
  done: number
  learning: number
  /** First topic that is not done yet, in curriculum order. */
  next?: CurriculumTopic
  percent: number
}

export function trackProgress(track: CurriculumTrack, states: Map<string, TopicState>): TrackProgress {
  const topics = trackOutline(track).flatMap((s) => s.topics)
  let done = 0
  let learning = 0
  let next: CurriculumTopic | undefined
  for (const topic of topics) {
    const state = states.get(topic.id) ?? 'new'
    if (state === 'done') done += 1
    else {
      if (state === 'learning') learning += 1
      if (!next) next = topic
    }
  }
  return { total: topics.length, done, learning, next, percent: topics.length ? Math.round((done / topics.length) * 100) : 0 }
}

export interface PlanStats {
  totalTasks: number
  doneTasks: number
  percent: number
  /** Unfinished tasks on days before today. */
  overdueTasks: number
  todayTasks: number
  todayDone: number
  studiedMinutes: number
  remainingMinutes: number
  /** Last date that has a task, or the goal's end. */
  endDate: string
  daysLeft: number
  /** Next unfinished task, today first, then the earliest after today; overdue ones count as today. */
  next?: { task: StudyTask; date: string }
  topicsScheduled: number
}

export function planStats(goal: Goal, roadmap: RoadmapDay[], today = todayKey()): PlanStats {
  const days = roadmap.filter((d) => d.goalId === goal.id).sort((a, b) => dayKey(a.date).localeCompare(dayKey(b.date)))
  let totalTasks = 0
  let doneTasks = 0
  let overdueTasks = 0
  let todayTasks = 0
  let todayDone = 0
  let studiedMinutes = 0
  let remainingMinutes = 0
  let lastWithTasks = ''
  let nextOverdue: { task: StudyTask; date: string } | undefined
  let nextToday: { task: StudyTask; date: string } | undefined
  let nextLater: { task: StudyTask; date: string } | undefined
  const topics = new Set<string>()
  for (const day of days) {
    const date = dayKey(day.date)
    if (day.tasks.length) lastWithTasks = date
    for (const task of day.tasks) {
      totalTasks += 1
      if (task.topicId) topics.add(task.topicId)
      const finished = task.status === 'Completed' || task.status === 'Skipped'
      if (task.status === 'Completed') doneTasks += 1
      studiedMinutes += task.actualDurationMinutes || (task.status === 'Completed' ? task.estDurationMinutes : 0)
      if (!finished) remainingMinutes += task.estDurationMinutes
      if (date === today) {
        todayTasks += 1
        if (task.status === 'Completed') todayDone += 1
      }
      if (finished) continue
      if (date < today) {
        overdueTasks += 1
        if (!nextOverdue) nextOverdue = { task, date }
      } else if (date === today) {
        if (!nextToday || (task.status === 'InProgress' && nextToday.task.status !== 'InProgress')) nextToday = { task, date }
      } else if (!nextLater) nextLater = { task, date }
    }
  }
  const goalEnd = shiftDay(dayKey(goal.startDate), Math.max(0, goal.durationDays - 1))
  const endDate = lastWithTasks && lastWithTasks > today ? lastWithTasks : lastWithTasks || goalEnd
  const daysLeft = Math.max(0, Math.round((Date.parse(`${endDate}T12:00:00`) - Date.parse(`${today}T12:00:00`)) / 86400000))
  return {
    totalTasks,
    doneTasks,
    percent: totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0,
    overdueTasks,
    todayTasks,
    todayDone,
    studiedMinutes,
    remainingMinutes,
    endDate,
    daysLeft,
    next: nextToday || nextOverdue || nextLater,
    topicsScheduled: topics.size,
  }
}

export interface TimelineRow {
  key: string
  label: string
  icon?: string
  start: string
  end: string
  total: number
  done: number
}

/** One bar per track: the first and last day it is scheduled, and how many of its tasks are done. */
export function planTimeline(goal: Goal, roadmap: RoadmapDay[], trackTitle: (id: string) => { title: string; icon?: string } | undefined): TimelineRow[] {
  const rows = new Map<string, TimelineRow>()
  const order = new Map(goal.tracks.map((t, i) => [t.trackId, t.order ?? i]))
  for (const day of roadmap) {
    if (day.goalId !== goal.id) continue
    const date = dayKey(day.date)
    for (const task of day.tasks) {
      if (task.activity === 'Revise Topic') continue
      const key = task.trackId || 'other'
      let row = rows.get(key)
      if (!row) {
        const info = task.trackId ? trackTitle(task.trackId) : undefined
        row = { key, label: info?.title || (task.trackId ? task.trackId.replace(/^track-/, '').replace(/-/g, ' ') : 'Your own tasks'), icon: info?.icon, start: date, end: date, total: 0, done: 0 }
        rows.set(key, row)
      }
      if (date < row.start) row.start = date
      if (date > row.end) row.end = date
      row.total += 1
      if (task.status === 'Completed') row.done += 1
    }
  }
  return [...rows.values()].sort((a, b) => a.start.localeCompare(b.start) || (order.get(a.key) ?? 99) - (order.get(b.key) ?? 99))
}

/** The seven dates (Sunday first) of the week that contains `key`. */
export function weekOf(key: string): string[] {
  const weekday = new Date(`${dayKey(key)}T12:00:00`).getDay()
  const sunday = shiftDay(key, -weekday)
  return Array.from({ length: 7 }, (_, i) => shiftDay(sunday, i))
}

/** Weeks (Sunday first) covering the month of `key`; dates outside the month are null. */
export function monthGrid(key: string): (string | null)[][] {
  const [y, m] = dayKey(key).split('-').map(Number)
  const first = `${y}-${String(m).padStart(2, '0')}-01`
  const daysInMonth = new Date(y, m, 0).getDate()
  const lead = new Date(`${first}T12:00:00`).getDay()
  const cells: (string | null)[] = Array.from({ length: lead }, () => null)
  for (let d = 1; d <= daysInMonth; d += 1) cells.push(`${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`)
  while (cells.length % 7) cells.push(null)
  const weeks: (string | null)[][] = []
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7))
  return weeks
}

/** "1 h 45 min", "40 min", "12 h". */
export function formatMinutes(minutes: number): string {
  const m = Math.max(0, Math.round(minutes))
  if (m < 60) return `${m} min`
  const h = Math.floor(m / 60)
  const rest = m % 60
  if (h >= 10 || !rest) return `${h} h`
  return `${h} h ${rest} min`
}
