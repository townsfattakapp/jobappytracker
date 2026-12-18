/**
 * Reading a JSON object out of a model's reply. Pure functions: the adapters
 * are bundled into the settings page too, so nothing here may need Node.
 */

/**
 * Escapes raw control characters (line breaks, tabs) inside JSON string
 * literals. A model that puts a code block in a string often writes the
 * line breaks as they are, which is the commonest reason its JSON is invalid.
 */
export function escapeControlCharsInStrings(text: string): string {
  let out = ''
  let inString = false
  let escaped = false
  for (const ch of text) {
    if (!inString) {
      if (ch === '"') inString = true
      out += ch
      continue
    }
    if (escaped) {
      escaped = false
      out += ch
      continue
    }
    if (ch === '\\') escaped = true
    else if (ch === '"') inString = false
    else {
      const code = ch.charCodeAt(0)
      if (code < 0x20) {
        out += ch === '\n' ? '\\n' : ch === '\r' ? '\\r' : ch === '\t' ? '\\t' : `\\u${code.toString(16).padStart(4, '0')}`
        continue
      }
    }
    out += ch
  }
  return out
}

/** The JSON object in a reply: as is, inside a code fence, or between its outermost braces; then the same with string line breaks escaped. */
export function extractJsonObject(text: string): Record<string, unknown> | null {
  const trimmed = text.trim()
  const candidates = [trimmed, trimmed.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '')]
  const first = trimmed.indexOf('{')
  const last = trimmed.lastIndexOf('}')
  if (first >= 0 && last > first) candidates.push(trimmed.slice(first, last + 1))
  for (const c of [...candidates, ...candidates.map(escapeControlCharsInStrings)]) {
    try {
      const parsed = JSON.parse(c)
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed as Record<string, unknown>
    } catch {
      // try the next candidate
    }
  }
  return null
}
