/**
 * Client-side entry point for running code from the editor.
 *
 * JavaScript executes locally in a Web Worker (instant, offline, no quota).
 * SQL runs locally too, on PostgreSQL compiled to WebAssembly (PGlite).
 * Every other language is sent to /api/run, which talks to a sandbox.
 */

export type RunnerLanguage =
  "javascript" | "typescript" | "java" | "python" | "cpp" | "go" | "sql";

export const RUNNER_LANGUAGES: { id: RunnerLanguage; label: string }[] = [
  { id: "java", label: "Java" },
  { id: "javascript", label: "JavaScript" },
  { id: "typescript", label: "TypeScript" },
  { id: "python", label: "Python" },
  { id: "cpp", label: "C++" },
  { id: "go", label: "Go" },
  { id: "sql", label: "SQL (PostgreSQL)" },
];

export interface RunResult {
  stdout: string;
  stderr: string;
  compileError: string;
  exitCode: number;
  engine: string;
  timeMs: number;
}

export function normalizeRunnerLanguage(
  value: string | undefined,
): RunnerLanguage {
  const v = (value || "").toLowerCase().trim();
  if (v === "c++" || v === "cpp" || v === "c") return "cpp";
  if (v === "js" || v === "node") return "javascript";
  if (v === "ts") return "typescript";
  if (v === "py") return "python";
  if (v === "golang") return "go";
  if (v === "postgres" || v === "postgresql" || v === "psql") return "sql";
  return (
    RUNNER_LANGUAGES.some((l) => l.id === v) ? v : "javascript"
  ) as RunnerLanguage;
}

/** Starter programs so a learner never stares at an empty editor. */
export const STARTER_CODE: Record<RunnerLanguage, string> = {
  java: `import java.util.*;

class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        // Read input with in.nextLine() / in.nextInt()
        System.out.println("Hello from Java");
    }
}
`,
  javascript: `// console.log() output appears in the panel below.
// readline() returns the next line of the Input box.
const nums = [2, 7, 11, 15];
console.log("Hello from JavaScript", nums);
`,
  typescript: `const greet = (name: string): string => \`Hello from \${name}\`;
console.log(greet("TypeScript"));
`,
  python: `import sys

def main():
    # Read input with input() or sys.stdin
    print("Hello from Python")

main()
`,
  cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cout << "Hello from C++" << endl;
    return 0;
}
`,
  go: `package main

import "fmt"

func main() {
    fmt.Println("Hello from Go")
}
`,
  sql: `-- Runs on PostgreSQL in your browser. Each run starts from an empty database,
-- so create your tables and data first, then query them.
CREATE TABLE departments (id int PRIMARY KEY, name text NOT NULL);
CREATE TABLE employees (
  id int PRIMARY KEY,
  name text NOT NULL,
  department_id int REFERENCES departments(id),
  salary numeric(10, 2) NOT NULL
);
INSERT INTO departments VALUES (1, 'Engineering'), (2, 'Sales');
INSERT INTO employees VALUES
  (1, 'Asha', 1, 1800000), (2, 'Ravi', 1, 2400000),
  (3, 'Meera', 2, 1200000), (4, 'Kabir', 2, 1500000);

-- Highest-paid employee in each department
SELECT d.name AS department, e.name, e.salary
FROM (
  SELECT *, rank() OVER (PARTITION BY department_id ORDER BY salary DESC) AS r
  FROM employees
) e
JOIN departments d ON d.id = e.department_id
WHERE e.r = 1
ORDER BY d.name;
`,
};

const JS_TIMEOUT_MS = 5000;
/** First run downloads and starts PostgreSQL (a few MB, cached afterwards), so it gets longer. */
const SQL_TIMEOUT_MS = 10_000;
const SQL_FIRST_RUN_TIMEOUT_MS = 60_000;
let sqlWorker: Worker | null = null;
let sqlReady = false;

function runSqlLocally(code: string): Promise<RunResult> {
  return new Promise((resolve) => {
    const started = performance.now();
    const fail = (stderr: string, exitCode = 1): RunResult => ({
      stdout: "",
      stderr,
      compileError: "",
      exitCode,
      engine: "PostgreSQL in your browser",
      timeMs: Math.round(performance.now() - started),
    });
    try {
      sqlWorker ??= new Worker(new URL("./sqlWorker.ts", import.meta.url), { type: "module" });
    } catch {
      resolve(fail("Your browser could not start the in-browser PostgreSQL."));
      return;
    }
    const worker = sqlWorker;
    const limit = sqlReady ? SQL_TIMEOUT_MS : SQL_FIRST_RUN_TIMEOUT_MS;
    const timer = window.setTimeout(() => {
      worker.terminate();
      sqlWorker = null;
      sqlReady = false;
      resolve(fail(`Stopped after ${limit / 1000}s. Is there a query that never finishes, such as a recursive CTE without a stop condition?`, 124));
    }, limit);
    worker.onmessage = (e: MessageEvent<{ stdout: string; stderr: string; exitCode: number; timeMs: number }>) => {
      window.clearTimeout(timer);
      sqlReady = true;
      resolve({ stdout: e.data.stdout, stderr: e.data.stderr, compileError: "", exitCode: e.data.exitCode, engine: "PostgreSQL in your browser", timeMs: e.data.timeMs });
    };
    worker.onerror = (e) => {
      window.clearTimeout(timer);
      worker.terminate();
      sqlWorker = null;
      sqlReady = false;
      resolve(fail(e.message || "The in-browser PostgreSQL stopped unexpectedly. Run again."));
    };
    worker.postMessage({ code });
  });
}

const WORKER_SOURCE = `
const inspect = (v) => {
  if (typeof v === 'string') return v;
  if (v === undefined) return 'undefined';
  if (typeof v === 'function') return v.toString();
  if (typeof v === 'bigint') return v + 'n';
  if (v instanceof Error) return v.stack || String(v);
  if (v instanceof Map) return 'Map(' + v.size + ') ' + JSON.stringify([...v]);
  if (v instanceof Set) return 'Set(' + v.size + ') ' + JSON.stringify([...v]);
  try { const s = JSON.stringify(v, null, 1); return s === undefined ? String(v) : s.replace(/\\n\\s*/g, ' '); } catch { return String(v); }
};
self.onmessage = async (e) => {
  const { code, stdin } = e.data;
  const out = [], err = [];
  const lines = String(stdin || '').split(/\\r?\\n/);
  let li = 0;
  const fmt = (args) => args.map(inspect).join(' ');
  self.readline = () => (li < lines.length ? lines[li++] : '');
  self.input = self.readline;
  self.STDIN = String(stdin || '');
  self.console = {
    log: (...a) => out.push(fmt(a)),
    info: (...a) => out.push(fmt(a)),
    debug: (...a) => out.push(fmt(a)),
    table: (...a) => out.push(fmt(a)),
    dir: (...a) => out.push(fmt(a)),
    warn: (...a) => err.push('[warn] ' + fmt(a)),
    error: (...a) => err.push(fmt(a)),
    assert: (c, ...a) => { if (!c) err.push('Assertion failed' + (a.length ? ': ' + fmt(a) : '')); },
  };
  let exitCode = 0;
  try {
    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
    await new AsyncFunction(code)();
    await new Promise((r) => setTimeout(r, 30));
  } catch (ex) {
    err.push(inspect(ex));
    exitCode = 1;
  }
  self.postMessage({ stdout: out.join('\\n'), stderr: err.join('\\n'), exitCode });
};
`;

function runJavaScriptLocally(code: string, stdin: string): Promise<RunResult> {
  return new Promise((resolve) => {
    const started = performance.now();
    let worker: Worker;
    try {
      const url = URL.createObjectURL(
        new Blob([WORKER_SOURCE], { type: "text/javascript" }),
      );
      worker = new Worker(url);
      URL.revokeObjectURL(url);
    } catch {
      resolve({
        stdout: "",
        stderr: "Your browser blocked the local JavaScript sandbox.",
        compileError: "",
        exitCode: 1,
        engine: "browser",
        timeMs: 0,
      });
      return;
    }
    const timer = window.setTimeout(() => {
      worker.terminate();
      resolve({
        stdout: "",
        stderr: `Timed out after ${JS_TIMEOUT_MS / 1000}s. Is there an infinite loop?`,
        compileError: "",
        exitCode: 124,
        engine: "browser",
        timeMs: Math.round(performance.now() - started),
      });
    }, JS_TIMEOUT_MS);
    worker.onmessage = (
      e: MessageEvent<{ stdout: string; stderr: string; exitCode: number }>,
    ) => {
      window.clearTimeout(timer);
      worker.terminate();
      resolve({
        ...e.data,
        compileError: "",
        engine: "browser",
        timeMs: Math.round(performance.now() - started),
      });
    };
    worker.onerror = (e) => {
      window.clearTimeout(timer);
      worker.terminate();
      resolve({
        stdout: "",
        stderr: e.message || "Script error",
        compileError: "",
        exitCode: 1,
        engine: "browser",
        timeMs: Math.round(performance.now() - started),
      });
    };
    worker.postMessage({ code, stdin });
  });
}

export async function runCode(
  language: RunnerLanguage,
  code: string,
  stdin = "",
): Promise<RunResult> {
  if (language === "javascript") return runJavaScriptLocally(code, stdin);
  if (language === "sql") return runSqlLocally(code);
  const res = await fetch("/api/run", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ language, code, stdin }),
  });
  const data = (await res.json().catch(() => ({}))) as Partial<RunResult> & {
    error?: string;
  };
  if (!res.ok || data.error)
    throw new Error(data.error || `Code runner failed (${res.status})`);
  return {
    stdout: data.stdout ?? "",
    stderr: data.stderr ?? "",
    compileError: data.compileError ?? "",
    exitCode: data.exitCode ?? 0,
    engine: data.engine ?? "server",
    timeMs: data.timeMs ?? 0,
  };
}
