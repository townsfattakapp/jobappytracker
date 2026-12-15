import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronDown, Pencil, Trash2 } from 'lucide-react'
import type { CurriculumTopic, CurriculumTrack, TopicDiagram, TopicNote } from '../../types'
import RichTextEditor from '../RichTextEditor'
import LessonBody from './LessonBody'
import { trackOutline, type TopicState } from '../../lib/learningProgress'

/** Neighbours of a topic inside its track, for the "where this fits" diagram and the previous/next links. */
export function topicNeighbours(track: CurriculumTrack | null, topicId: string | undefined) {
  if (!track || !topicId) return null
  const outline = trackOutline(track)
  const flat = outline.flatMap((s, si) => s.topics.map((t) => ({ topic: t, section: s.category, sectionIndex: si })))
  const index = flat.findIndex((x) => x.topic.id === topicId)
  if (index < 0) return null
  return {
    prev: flat[index - 1],
    current: flat[index],
    next: flat[index + 1],
    position: index + 1,
    total: flat.length,
    sectionCount: outline.length,
  }
}

const STATE_LABEL: Record<TopicState, string> = { new: 'Not started', learning: 'In progress', done: 'Learned' }

/** Previous → this → next, with the section and the topic's place in the track. */
export function WhereItFits({
  track,
  topic,
  states,
  onOpen,
}: {
  track: CurriculumTrack | null
  topic: CurriculumTopic | null
  states: Map<string, TopicState>
  onOpen?: (id: string) => void
}) {
  const n = topicNeighbours(track, topic?.id)
  if (!n || !track) return null
  const node = (item: typeof n.prev, role: 'prev' | 'current' | 'next') => {
    if (!item) return <div className="fit-node is-empty" aria-hidden="true">{role === 'prev' ? 'Start of the track' : 'End of the track'}</div>
    const state = states.get(item.topic.id) ?? 'new'
    const body = (
      <>
        <span className="fit-node-kicker">{role === 'prev' ? 'Before this' : role === 'next' ? 'Up next' : 'You are here'}</span>
        <span className="fit-node-title">{item.topic.title}</span>
        <span className={`fit-node-state is-${state}`}>
          {state === 'done' && <Check size={12} aria-hidden="true" />}
          {STATE_LABEL[state]}
        </span>
      </>
    )
    if (role === 'current' || !onOpen) return <div className={`fit-node is-${role}`}>{body}</div>
    return (
      <button type="button" className={`fit-node is-${role}`} onClick={() => onOpen(item.topic.id)}>
        {body}
      </button>
    )
  }
  const sectionTopics = trackOutline(track)[n.current.sectionIndex]?.topics ?? []
  const inSection = sectionTopics.findIndex((t) => t.id === n.current.topic.id) + 1
  return (
    <section className="lesson-card" aria-labelledby="fit-title">
      <div className="lesson-card-head">
        <h2 id="fit-title" className="lesson-h">Where this fits</h2>
        <span className="lesson-muted">
          Topic {n.position} of {n.total} in {track.title}
        </span>
      </div>
      <p className="lesson-muted fit-section">
        Section {n.current.sectionIndex + 1} of {n.sectionCount}: <strong>{n.current.section.title}</strong> · topic {inSection} of {sectionTopics.length} here
      </p>
      <div className="fit-flow">
        {node(n.prev, 'prev')}
        <span className="fit-arrow" aria-hidden="true" />
        {node(n.current, 'current')}
        <span className="fit-arrow" aria-hidden="true" />
        {node(n.next, 'next')}
      </div>
      <div className="fit-track" aria-hidden="true">
        <span style={{ width: `${Math.max(2, Math.round((n.position / n.total) * 100))}%` }} />
      </div>
    </section>
  )
}

/** Authored questions with the answer hidden until the learner asks for it. */
export function CheckYourself({ items, title = 'Check yourself' }: { items: { question: string; answer: string }[]; title?: string }) {
  const [shown, setShown] = useState<Set<number>>(new Set())
  if (!items.length) return null
  const toggle = (i: number) =>
    setShown((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })
  return (
    <section className="lesson-card" aria-labelledby="check-title">
      <div className="lesson-card-head">
        <h2 id="check-title" className="lesson-h">{title}</h2>
        <span className="lesson-muted">
          Answer in your head first, then check. {shown.size} of {items.length} checked
        </span>
      </div>
      <ol className="check-list">
        {items.map((q, i) => (
          <li key={i}>
            <p className="check-q">{q.question}</p>
            {shown.has(i) ? (
              <p className="check-a">{q.answer}</p>
            ) : null}
            <button type="button" className="check-toggle" aria-expanded={shown.has(i)} onClick={() => toggle(i)}>
              {shown.has(i) ? 'Hide the answer' : 'Show the answer'}
              <ChevronDown size={14} aria-hidden="true" className={shown.has(i) ? 'rotate-180' : ''} />
            </button>
          </li>
        ))}
      </ol>
    </section>
  )
}

/** A note or saved lesson: read view by default, the editor on demand. */
export function NoteCard({
  note,
  diagrams,
  variant,
  onSave,
  onDelete,
}: {
  note: TopicNote
  diagrams: TopicDiagram[]
  variant: 'lesson' | 'note'
  onSave: (title: string, content: string, attachments: TopicNote['attachments']) => void
  onDelete: () => void
}) {
  const [editing, setEditing] = useState(!note.content.replace(/<[^>]+>/g, '').trim())
  const displayTitle = variant === 'lesson' ? note.title.replace(/^AI (explanation|design walkthrough|object design):\s*/i, '') : note.title
  if (editing)
    return (
      <article className="lesson-card is-editing">
        <RichTextEditor
          initialTitle={note.title}
          initialContent={note.content}
          attachments={note.attachments || []}
          onUpdate={onSave}
          onDelete={onDelete}
        />
        <div className="flex justify-end mt-3">
          <button type="button" className="btn btn-primary btn-sm" onClick={() => setEditing(false)}>
            Done editing
          </button>
        </div>
      </article>
    )
  return (
    <article className={`lesson-card ${variant === 'lesson' ? 'is-lesson' : ''}`}>
      <header className="lesson-card-head">
        <div className="min-w-0">
          <p className="lesson-kicker">{variant === 'lesson' ? 'Full lesson' : 'Your note'}</p>
          <h2 className="lesson-h">{displayTitle || 'Untitled note'}</h2>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button type="button" className="btn btn-ghost btn-sm inline-flex items-center gap-1.5" onClick={() => setEditing(true)}>
            <Pencil size={14} aria-hidden="true" /> Edit
          </button>
          <button type="button" className="btn btn-ghost btn-sm inline-flex items-center gap-1.5 text-destructive" onClick={onDelete} aria-label={`Delete ${displayTitle || 'this note'}`}>
            <Trash2 size={14} aria-hidden="true" />
          </button>
        </div>
      </header>
      <LessonBody html={note.content} diagrams={diagrams} idPrefix={`n${note.id.slice(0, 6)}`} showContents={variant === 'lesson'} />
    </article>
  )
}

/** Previous and next topic at the end of a lesson. */
export function LessonPager({ track, topicId, onOpen }: { track: CurriculumTrack | null; topicId?: string; onOpen?: (id: string) => void }) {
  const n = topicNeighbours(track, topicId)
  if (!n || !onOpen || (!n.prev && !n.next)) return null
  return (
    <nav className="lesson-pager" aria-label="Other topics in this track">
      {n.prev ? (
        <button type="button" onClick={() => onOpen(n.prev!.topic.id)}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>
            <small>Previous</small>
            {n.prev.topic.title}
          </span>
        </button>
      ) : (
        <span />
      )}
      {n.next ? (
        <button type="button" className="is-next" onClick={() => onOpen(n.next!.topic.id)}>
          <span>
            <small>Next</small>
            {n.next.topic.title}
          </span>
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      ) : (
        <span />
      )}
    </nav>
  )
}
