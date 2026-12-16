/// <reference lib="webworker" />
/**
 * Runs SQL in the learner's browser on PGlite (PostgreSQL compiled to WebAssembly),
 * so SQL practice behaves like real PostgreSQL without a server. Each run starts
 * from an empty database: the script is the whole program (schema, data, queries).
 */
import { PGlite } from '@electric-sql/pglite'

type Field = { name: string }
type Result = { rows: Record<string, unknown>[]; fields: Field[]; affectedRows?: number }

const MAX_ROWS = 200
const MAX_OUTPUT = 50_000

let db: PGlite | null = null

const RESET = `
DO $$
DECLARE s text;
BEGIN
  FOR s IN SELECT nspname FROM pg_namespace WHERE nspname NOT LIKE 'pg\\_%' AND nspname <> 'information_schema' LOOP
    EXECUTE format('DROP SCHEMA %I CASCADE', s);
  END LOOP;
END $$;
CREATE SCHEMA public;
RESET ALL;
`

async function fresh(): Promise<PGlite> {
  if (db) {
    try {
      await db.exec('ROLLBACK').catch(() => undefined)
      await db.exec(RESET)
      return db
    } catch {
      await db.close().catch(() => undefined)
      db = null
    }
  }
  db = await PGlite.create()
  return db
}

function cell(v: unknown): string {
  if (v === null || v === undefined) return 'NULL'
  if (v instanceof Date) return v.toISOString().replace('T', ' ').replace(/\.000Z$/, '').replace(/Z$/, '')
  if (typeof v === 'object') return JSON.stringify(v)
  return String(v)
}

/** A psql-style table: header, separator, rows and a row count. */
function table(result: Result): string {
  const names = result.fields.map((f) => f.name)
  const shown = result.rows.slice(0, MAX_ROWS)
  const data = shown.map((row) => names.map((n) => cell(row[n])))
  const widths = names.map((n, i) => Math.max(n.length, ...data.map((r) => r[i].length)))
  const line = (cells: string[]) => cells.map((c, i) => ` ${c.padEnd(widths[i])} `).join('|').replace(/\s+$/, '')
  const out = [line(names), widths.map((w) => '-'.repeat(w + 2)).join('+'), ...data.map(line)]
  const n = result.rows.length
  out.push(n > MAX_ROWS ? `(${n} rows, first ${MAX_ROWS} shown)` : `(${n} ${n === 1 ? 'row' : 'rows'})`)
  return out.join('\n')
}

self.onmessage = async (e: MessageEvent<{ code: string }>) => {
  const started = performance.now()
  let stdout = ''
  let stderr = ''
  let exitCode = 0
  try {
    const pg = await fresh()
    const results = (await pg.exec(e.data.code)) as Result[]
    stdout = results
      .map((r) => (r.fields.length ? table(r) : r.affectedRows ? `OK, ${r.affectedRows} ${r.affectedRows === 1 ? 'row' : 'rows'} affected` : ''))
      .filter(Boolean)
      .join('\n\n')
    if (!stdout) stdout = 'Done. No query returned rows: add a SELECT to see results.'
  } catch (err) {
    const ex = err as { message?: string; position?: string | number; hint?: string; detail?: string }
    stderr = [`ERROR: ${ex.message || String(err)}`, ex.detail ? `DETAIL: ${ex.detail}` : '', ex.hint ? `HINT: ${ex.hint}` : '', ex.position ? `(at character ${ex.position} of your script)` : '']
      .filter(Boolean)
      .join('\n')
    exitCode = 1
  }
  self.postMessage({ stdout: stdout.slice(0, MAX_OUTPUT), stderr, exitCode, timeMs: Math.round(performance.now() - started) })
}
