import { useEffect, useMemo, useRef, useState } from 'react'
import { Maximize2, X } from 'lucide-react'
import type { TopicDiagram } from '../../types'
import { highlightCode } from '../../lib/markdown'
import { renderMermaidSvg } from '../../lib/mermaidRender'
import { useIsDark } from '../../lib/useTheme'

/**
 * Read view for a lesson or note: headings, lists, tables, highlighted code with a Copy button,
 * and Mermaid diagrams drawn in place. The stored HTML (from the note editor or an AI lesson) is
 * cleaned against an allowlist before it is shown.
 */

const ALLOWED_TAGS = new Set(['p', 'br', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'strong', 'b', 'em', 'i', 'u', 's', 'del', 'mark', 'code', 'pre', 'blockquote', 'ul', 'ol', 'li', 'a', 'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'colgroup', 'col', 'hr', 'span', 'div', 'label', 'input', 'img', 'sup', 'sub'])
const DROP_TAGS = new Set(['script', 'style', 'iframe', 'object', 'embed', 'link', 'meta', 'svg', 'math', 'form', 'button', 'textarea', 'select', 'template'])
const ALLOWED_ATTRS = new Set(['href', 'class', 'colspan', 'rowspan', 'data-type', 'data-checked', 'type', 'checked', 'disabled', 'alt', 'src', 'title', 'start'])

function safeUrl(value: string, image: boolean): boolean {
  const v = value.trim().toLowerCase()
  if (image) return v.startsWith('https://') || v.startsWith('data:image/png') || v.startsWith('data:image/jpeg') || v.startsWith('data:image/gif') || v.startsWith('data:image/webp')
  return v.startsWith('https://') || v.startsWith('http://') || v.startsWith('mailto:') || v.startsWith('#')
}

function clean(node: Element) {
  for (const child of Array.from(node.children)) {
    const tag = child.tagName.toLowerCase()
    if (DROP_TAGS.has(tag)) {
      child.remove()
      continue
    }
    if (!ALLOWED_TAGS.has(tag)) {
      clean(child)
      child.replaceWith(...Array.from(child.childNodes))
      continue
    }
    for (const attr of Array.from(child.attributes)) {
      const name = attr.name.toLowerCase()
      if (!ALLOWED_ATTRS.has(name)) child.removeAttribute(attr.name)
      else if ((name === 'href' || name === 'src') && !safeUrl(attr.value, name === 'src')) child.removeAttribute(attr.name)
    }
    if (tag === 'input') {
      if (child.getAttribute('type') !== 'checkbox') {
        child.remove()
        continue
      }
      child.setAttribute('disabled', '')
    }
    if (tag === 'a') {
      child.setAttribute('target', '_blank')
      child.setAttribute('rel', 'noopener noreferrer')
    }
    clean(child)
  }
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'section'

export interface LessonSection {
  id: string
  title: string
}

interface Prepared {
  html: string
  diagrams: string[]
  sections: LessonSection[]
}

/** Cleans the HTML and swaps code blocks, tables and old diagram pointers for their rich versions. */
export function prepareLessonHtml(html: string, savedDiagrams: TopicDiagram[] = [], idPrefix = 'lesson'): Prepared {
  if (typeof DOMParser === 'undefined') return { html: '', diagrams: [], sections: [] }
  const doc = new DOMParser().parseFromString(`<body>${html}</body>`, 'text/html')
  const body = doc.body
  clean(body)
  const diagrams: string[] = []
  const diagramSlot = (code: string) => {
    const figure = doc.createElement('figure')
    figure.className = 'lesson-diagram'
    figure.setAttribute('data-diagram', String(diagrams.length))
    diagrams.push(code)
    return figure
  }

  body.querySelectorAll('pre').forEach((pre) => {
    const code = pre.querySelector('code')
    const text = (code ?? pre).textContent ?? ''
    const lang = /language-([\w+#-]+)/.exec(code?.className || '')?.[1]?.toLowerCase() || ''
    if (lang === 'mermaid' || /^\s*(flowchart|graph|sequenceDiagram|classDiagram|stateDiagram(-v2)?|erDiagram|journey|gantt|mindmap|timeline)\b/.test(text)) {
      pre.replaceWith(diagramSlot(text))
      return
    }
    const { html: highlighted, language } = highlightCode(text.replace(/\n$/, ''), lang || undefined)
    const card = doc.createElement('div')
    card.className = 'code-card'
    card.innerHTML = `<div class="code-card-head"><span></span><button type="button" class="copy-code" data-copy>Copy</button></div><pre><code class="hljs"></code></pre>`
    card.querySelector('span')!.textContent = language === 'plaintext' ? 'text' : language
    card.querySelector('code')!.innerHTML = highlighted
    pre.replaceWith(card)
  })

  // Lessons saved before diagrams were drawn inline left a pointer where each diagram was.
  body.querySelectorAll('blockquote').forEach((quote) => {
    const match = /Diagram:\s*(.+?)\s*[—-]+\s*open the Diagrams tab/i.exec(quote.textContent || '')
    if (!match) return
    const saved = savedDiagrams.find((d) => d.title.trim().toLowerCase() === match[1].trim().toLowerCase())
    if (saved?.mermaidCode) quote.replaceWith(diagramSlot(saved.mermaidCode))
  })

  body.querySelectorAll('table').forEach((table) => {
    const parent = table.parentElement
    if (parent && parent.classList.contains('tableWrapper')) {
      parent.className = 'lesson-table'
      return
    }
    const wrap = doc.createElement('div')
    wrap.className = 'lesson-table'
    table.replaceWith(wrap)
    wrap.appendChild(table)
  })
  body.querySelectorAll('table p').forEach((p) => p.replaceWith(...Array.from(p.childNodes)))

  const sections: LessonSection[] = []
  const used = new Set<string>()
  body.querySelectorAll('h2').forEach((h) => {
    const title = (h.textContent || '').trim()
    if (!title) return
    let id = `${idPrefix}-${slugify(title)}`
    while (used.has(id)) id += '-x'
    used.add(id)
    h.id = id
    sections.push({ id, title })
  })

  return { html: body.innerHTML, diagrams, sections }
}

function DiagramZoom({ svg, onClose }: { svg: string; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="lesson-zoom" role="dialog" aria-modal="true" aria-label="Diagram, enlarged" onClick={onClose}>
      <div className="lesson-zoom-panel" onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} type="button" className="lesson-zoom-close" onClick={onClose} aria-label="Close the enlarged diagram">
          <X size={18} aria-hidden="true" />
        </button>
        <div className="lesson-zoom-svg" dangerouslySetInnerHTML={{ __html: svg }} />
      </div>
    </div>
  )
}

/** A single Mermaid diagram drawn in the app palette, with a source fallback when it cannot be drawn. */
export function DiagramView({ code, title }: { code: string; title?: string }) {
  const isDark = useIsDark()
  const [svg, setSvg] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)
  const [zoom, setZoom] = useState(false)
  useEffect(() => {
    let active = true
    setFailed(false)
    renderMermaidSvg(code, isDark).then(
      (out) => active && setSvg(out),
      () => active && setFailed(true),
    )
    return () => {
      active = false
    }
  }, [code, isDark])
  if (failed)
    return (
      <figure className="lesson-diagram is-failed">
        <figcaption>This diagram could not be drawn, so here is its outline.</figcaption>
        <pre>{code}</pre>
      </figure>
    )
  return (
    <figure className="lesson-diagram">
      {title && <figcaption>{title}</figcaption>}
      {svg ? (
        <>
          <div className="lesson-diagram-svg" dangerouslySetInnerHTML={{ __html: svg }} />
          <button type="button" className="lesson-diagram-zoom" onClick={() => setZoom(true)}>
            <Maximize2 size={14} aria-hidden="true" /> Enlarge
          </button>
        </>
      ) : (
        <div className="lesson-diagram-loading">Drawing the diagram…</div>
      )}
      {zoom && svg && <DiagramZoom svg={svg} onClose={() => setZoom(false)} />}
    </figure>
  )
}

/**
 * Renders lesson HTML. Diagrams are drawn after mount into their slots; Copy buttons work through
 * one delegated click handler.
 */
export default function LessonBody({ html, diagrams: savedDiagrams = [], idPrefix = 'lesson', showContents = false, className = '' }: { html: string; diagrams?: TopicDiagram[]; idPrefix?: string; showContents?: boolean; className?: string }) {
  const isDark = useIsDark()
  const ref = useRef<HTMLDivElement>(null)
  const prepared = useMemo(() => prepareLessonHtml(html, savedDiagrams, idPrefix), [html, savedDiagrams, idPrefix])
  const [zoomSvg, setZoomSvg] = useState<string | null>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    let active = true
    root.querySelectorAll<HTMLElement>('figure[data-diagram]').forEach((slot) => {
      const code = prepared.diagrams[Number(slot.dataset.diagram)]
      if (!code) return
      slot.classList.remove('is-failed')
      slot.innerHTML = '<div class="lesson-diagram-loading">Drawing the diagram…</div>'
      renderMermaidSvg(code, isDark).then(
        (svg) => {
          if (!active) return
          slot.innerHTML = `<div class="lesson-diagram-svg">${svg}</div><button type="button" class="lesson-diagram-zoom" data-zoom>Enlarge</button>`
        },
        () => {
          if (!active) return
          slot.classList.add('is-failed')
          slot.innerHTML = '<figcaption>This diagram could not be drawn, so here is its outline.</figcaption><pre></pre>'
          slot.querySelector('pre')!.textContent = code
        },
      )
    })
    return () => {
      active = false
    }
  }, [prepared, isDark])

  const onClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement
    const copy = target.closest<HTMLButtonElement>('[data-copy]')
    if (copy) {
      const text = copy.closest('.code-card')?.querySelector('pre')?.textContent || ''
      void navigator.clipboard?.writeText(text).then(() => {
        copy.textContent = 'Copied'
        window.setTimeout(() => (copy.textContent = 'Copy'), 1500)
      })
      return
    }
    const zoom = target.closest<HTMLButtonElement>('[data-zoom]')
    if (zoom) {
      const svg = zoom.closest('figure')?.querySelector('.lesson-diagram-svg')?.innerHTML
      if (svg) setZoomSvg(svg)
    }
  }

  return (
    <div className={className}>
      {showContents && prepared.sections.length >= 3 && (
        <nav className="lesson-contents" aria-label="In this lesson">
          <span>In this lesson</span>
          <ol>
            {prepared.sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }}
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
      <div ref={ref} className="lesson-prose" onClick={onClick} dangerouslySetInnerHTML={{ __html: prepared.html }} />
      {zoomSvg && <DiagramZoom svg={zoomSvg} onClose={() => setZoomSvg(null)} />}
    </div>
  )
}
