import { useEffect, useRef, useState } from "react";
import Editor, { type OnMount } from "@monaco-editor/react";
import { useIsDark } from "../../lib/useTheme";
import {
  normalizeRunnerLanguage,
  runCode,
  RUNNER_LANGUAGES,
  STARTER_CODE,
  type RunnerLanguage,
  type RunResult,
} from "../../lib/codeRunner";
import {
  judgeSolution,
  type JudgeMode,
  type JudgeResponse,
} from "../../lib/judge/client";
import JudgeResults from "./JudgeResults";

interface AlgoEditorProps {
  initialLanguage?: string;
  initialCode?: string;
  onCodeChange?: (code: string) => void;
  /** Return false to refuse the switch (e.g. the learner kept their code). */
  onLanguageChange?: (language: string) => boolean | void;
  readOnly?: boolean;
  /** Total component height (CSS length). */
  height?: string;
  /**
   * Coding-problem mode: "Run" checks the problem's examples and "Submit" runs
   * every test, as on LeetCode, instead of a free-form run with stdin.
   */
  judge?: {
    problemId: string;
    onResult?: (report: JudgeResponse, language: RunnerLanguage, code: string) => void;
  };
}

type Status = "idle" | "running" | "ok" | "error";

export default function AlgoEditor({
  initialLanguage = "javascript",
  initialCode = "",
  onCodeChange,
  onLanguageChange,
  readOnly = false,
  height = "600px",
  judge,
}: AlgoEditorProps) {
  const [code, setCode] = useState(initialCode);
  const [language, setLanguage] = useState<RunnerLanguage>(() =>
    normalizeRunnerLanguage(initialLanguage),
  );
  const [stdin, setStdin] = useState("");
  const [showStdin, setShowStdin] = useState(false);
  const [result, setResult] = useState<RunResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [consoleOpen, setConsoleOpen] = useState(true);
  const [judgeMode, setJudgeMode] = useState<JudgeMode>("run");
  const [report, setReport] = useState<JudgeResponse | null>(null);
  const isDark = useIsDark();
  const runRef = useRef<() => void>(() => {});
  const outputRef = useRef<HTMLDivElement>(null);

  // Follow the language chosen in the surrounding form (e.g. the DSA attempt logger).
  useEffect(() => {
    setLanguage(normalizeRunnerLanguage(initialLanguage));
  }, [initialLanguage]);

  useEffect(() => {
    setCode(initialCode);
  }, [initialCode]);

  const updateCode = (value: string) => {
    setCode(value);
    onCodeChange?.(value);
  };

  const changeLanguage = (next: RunnerLanguage) => {
    if (onLanguageChange?.(next) === false) return;
    setLanguage(next);
    setReport(null);
    setResult(null);
    setError(null);
    setStatus("idle");
  };

  const insertTemplate = () => {
    if (
      code.trim() &&
      !window.confirm("Replace the current code with the starter template?")
    )
      return;
    updateCode(STARTER_CODE[language]);
  };

  const run = async () => {
    if (status === "running") return;
    if (!code.trim()) {
      setError(
        "Nothing to run yet. Write some code or insert the starter template.",
      );
      setStatus("error");
      setConsoleOpen(true);
      return;
    }
    setStatus("running");
    setError(null);
    setConsoleOpen(true);
    try {
      const res = await runCode(language, code, stdin);
      setResult(res);
      setStatus(res.exitCode === 0 && !res.compileError ? "ok" : "error");
    } catch (err) {
      setResult(null);
      setError(err instanceof Error ? err.message : "Code runner failed");
      setStatus("error");
    }
  };
  const runTests = async (mode: JudgeMode) => {
    if (!judge || status === "running" || language === "sql") return;
    if (!code.trim()) {
      setError("Nothing to run yet. Write your solution first.");
      setStatus("error");
      setConsoleOpen(true);
      return;
    }
    setJudgeMode(mode);
    setStatus("running");
    setError(null);
    setConsoleOpen(true);
    try {
      const res = await judgeSolution(judge.problemId, language, code, mode);
      setReport(res);
      setStatus(res.verdict === "Accepted" ? "ok" : "error");
      judge.onResult?.(res, language, code);
    } catch (err) {
      setReport(null);
      setError(err instanceof Error ? err.message : "The code runner failed");
      setStatus("error");
    }
  };
  runRef.current = () => void (judge ? runTests("run") : run());
  const submitRef = useRef<() => void>(() => {});
  submitRef.current = () => void runTests("submit");

  const onMount: OnMount = (editor, monaco) => {
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () =>
      runRef.current(),
    );
    editor.addCommand(
      monaco.KeyMod.CtrlCmd | monaco.KeyMod.Shift | monaco.KeyCode.Enter,
      () => submitRef.current(),
    );
  };

  useEffect(() => {
    if (outputRef.current) outputRef.current.scrollTop = 0;
  }, [result, error, report]);

  const isEmpty = !code.trim();
  const hasOutput = Boolean(
    result?.stdout || result?.stderr || result?.compileError,
  );

  return (
    <div
      className={`runner ${judge ? "is-judge" : ""}`}
      style={{ height }}
      data-status={status}
    >
      {/* Toolbar */}
      <div className="runner-toolbar">
        <label className="runner-lang">
          <span className="sr-only">Language</span>
          <select
            value={language}
            onChange={(e) => changeLanguage(e.target.value as RunnerLanguage)}
            disabled={readOnly}
            aria-label="Code language"
          >
            {RUNNER_LANGUAGES.filter((l) => !judge || l.id !== "sql").map((l) => (
              <option key={l.id} value={l.id}>
                {l.label}
              </option>
            ))}
          </select>
        </label>
        <span
          className="runner-engine"
          title={
            language === "javascript"
              ? "JavaScript runs inside your browser"
              : language === "sql"
                ? "PostgreSQL runs inside your browser; each run starts from an empty database"
                : "Runs on a remote sandbox"
          }
        >
          {judge
            ? "Checked against tests"
            : language === "javascript"
              ? "Runs in browser"
              : language === "sql"
                ? "PostgreSQL in browser"
                : "Runs in sandbox"}
        </span>
        <div className="ml-auto flex items-center gap-1.5">
          {!readOnly && judge && (
            <>
              <button
                type="button"
                onClick={() => void runTests("run")}
                disabled={status === "running"}
                className="runner-tool"
                title="Run the examples (Ctrl+Enter)"
              >
                {status === "running" && judgeMode === "run" ? "Running…" : "Run"}
              </button>
              <button
                type="button"
                onClick={() => void runTests("submit")}
                disabled={status === "running"}
                className="runner-run"
                title="Run every test, hidden ones included (Ctrl+Shift+Enter)"
              >
                {status === "running" && judgeMode === "submit" ? (
                  <>
                    <span className="runner-spinner" aria-hidden="true" />{" "}
                    Judging
                  </>
                ) : (
                  "Submit"
                )}
              </button>
            </>
          )}
          {!readOnly && !judge && (
            <>
              <button
                type="button"
                onClick={insertTemplate}
                className="runner-tool"
                title="Insert a starter program"
              >
                {isEmpty ? "Start from template" : "Template"}
              </button>
              <button
                type="button"
                onClick={() => setShowStdin((v) => !v)}
                className={`runner-tool ${showStdin || stdin ? "is-active" : ""}`}
                aria-pressed={showStdin}
              >
                Input{stdin ? " •" : ""}
              </button>
              <button
                type="button"
                onClick={() => void run()}
                disabled={status === "running"}
                className="runner-run"
                title="Run (Ctrl+Enter)"
              >
                {status === "running" ? (
                  <>
                    <span className="runner-spinner" aria-hidden="true" />{" "}
                    Running
                  </>
                ) : (
                  <>
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-3.5 h-3.5"
                      aria-hidden="true"
                    >
                      <path d="M7 5v14l12-7z" />
                    </svg>
                    Run
                  </>
                )}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Editor */}
      <div className="runner-editor">
        <Editor
          height="100%"
          language={language}
          theme={isDark ? "vs-dark" : "light"}
          value={code}
          onChange={(value) => updateCode(value ?? "")}
          onMount={onMount}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            fontFamily:
              "var(--font-mono), JetBrains Mono, ui-monospace, monospace",
            fontLigatures: true,
            scrollBeyondLastLine: false,
            readOnly,
            padding: { top: 14, bottom: 14 },
            lineNumbersMinChars: 3,
            renderLineHighlight: "gutter",
            smoothScrolling: true,
            tabSize: language === "python" || language === "go" ? 4 : 2,
            automaticLayout: true,
          }}
        />
        {isEmpty && !readOnly && (
          <div className="runner-placeholder" aria-hidden="true">
            Write your {RUNNER_LANGUAGES.find((l) => l.id === language)?.label}{" "}
            solution here, or{" "}
            <button
              type="button"
              onClick={insertTemplate}
              className="underline decoration-dotted underline-offset-2 pointer-events-auto"
            >
              start from a template
            </button>
            .
          </div>
        )}
      </div>

      {/* Stdin */}
      {showStdin && !readOnly && (
        <div className="runner-stdin">
          <label className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            <span>Program input (stdin)</span>
            {stdin && (
              <button
                type="button"
                onClick={() => setStdin("")}
                className="runner-tool"
              >
                Clear
              </button>
            )}
          </label>
          <textarea
            value={stdin}
            onChange={(e) => setStdin(e.target.value)}
            rows={3}
            placeholder={
              language === "javascript"
                ? "One value per line. Read it with readline() in your code."
                : "One value per line, exactly as you would type it into the terminal."
            }
            spellCheck={false}
          />
        </div>
      )}

      {/* Console */}
      {!readOnly && (
        <div className={`runner-console ${consoleOpen ? "is-open" : ""}`}>
          <button
            type="button"
            className="runner-console-head"
            onClick={() => setConsoleOpen((v) => !v)}
            aria-expanded={consoleOpen}
          >
            <span className="flex items-center gap-2">
              <span
                className={`runner-chevron ${consoleOpen ? "is-open" : ""}`}
                aria-hidden="true"
              >
                ▸
              </span>
              {judge ? "Test results" : "Output"}
              {judge && status !== "running" && report && (
                <span
                  className={`runner-badge ${report.verdict === "Accepted" ? "is-ok" : "is-err"}`}
                >
                  {report.verdict === "Accepted" ? "✓" : "✕"} {report.passed}/
                  {report.total}
                </span>
              )}
              {!judge && status === "ok" && result && (
                <span className="runner-badge is-ok">
                  ✓ Exit 0 · {result.timeMs} ms
                </span>
              )}
              {!judge && status === "error" && result && (
                <span className="runner-badge is-err">
                  ✕ Exit {result.exitCode}
                </span>
              )}
              {status === "error" && !result && !report && (
                <span className="runner-badge is-err">✕ Failed</span>
              )}
              {status === "running" && (
                <span className="runner-badge">Running…</span>
              )}
            </span>
            <span className="flex items-center gap-2 text-[11px] font-normal normal-case tracking-normal text-muted-foreground">
              {result?.engine && (
                <span className="hidden sm:inline">{result.engine}</span>
              )}
              {(hasOutput || error || report) && (
                <span
                  role="button"
                  tabIndex={0}
                  className="runner-tool"
                  onClick={(e) => {
                    e.stopPropagation();
                    setResult(null);
                    setReport(null);
                    setError(null);
                    setStatus("idle");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      setResult(null);
                      setReport(null);
                      setError(null);
                      setStatus("idle");
                    }
                  }}
                >
                  Clear
                </span>
              )}
            </span>
          </button>
          {consoleOpen && judge && (
            <div className="runner-output" ref={outputRef} aria-live="polite">
              <JudgeResults
                report={report}
                running={status === "running"}
                runningMode={judgeMode}
                error={status !== "running" ? error : null}
              />
            </div>
          )}
          {consoleOpen && !judge && (
            <div className="runner-output" ref={outputRef} aria-live="polite">
              {status === "running" && (
                <p className="runner-muted">Compiling and running your code…</p>
              )}
              {status !== "running" && error && (
                <pre className="runner-line is-err">{error}</pre>
              )}
              {status !== "running" && result && (
                <>
                  {result.compileError && (
                    <>
                      <p className="runner-label is-err">Compile error</p>
                      <pre className="runner-line is-err">
                        {result.compileError}
                      </pre>
                    </>
                  )}
                  {result.stdout && (
                    <pre className="runner-line">{result.stdout}</pre>
                  )}
                  {result.stderr && (
                    <>
                      {result.stdout && (
                        <p className="runner-label is-err">stderr</p>
                      )}
                      <pre className="runner-line is-err">{result.stderr}</pre>
                    </>
                  )}
                  {!hasOutput && (
                    <p className="runner-muted">
                      Program finished with no output. Print something to see it
                      here.
                    </p>
                  )}
                </>
              )}
              {status === "idle" && !result && !error && (
                <p className="runner-muted">
                  Press <kbd>Run</kbd> or <kbd>Ctrl</kbd>+<kbd>Enter</kbd> to
                  see your program&apos;s output here.
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
