import { NextResponse } from "next/server";
import { requireAccess } from "../../../lib/server/entitlement";
import { LANGUAGES, runInSandbox, type Language } from "../../../lib/server/sandbox";

export const maxDuration = 60;

/** Runs a free-form program from the editor on the sandbox (see lib/server/sandbox.ts). */

const MAX_CODE = 64_000;
const MAX_STDIN = 16_000;

// --- Route -----------------------------------------------------------------

export async function POST(req: Request) {
  // The sandbox is a paid feature: signed-in accounts with an active pass.
  const gate = await requireAccess();
  if (gate instanceof NextResponse) return gate;
  let body: { language?: unknown; code?: unknown; stdin?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 },
    );
  }

  const language =
    typeof body.language === "string"
      ? (body.language.toLowerCase() as Language)
      : null;
  if (!language || !LANGUAGES.includes(language)) {
    return NextResponse.json(
      { error: `Unsupported language. Use one of: ${LANGUAGES.join(", ")}` },
      { status: 400 },
    );
  }
  const code = typeof body.code === "string" ? body.code : "";
  const stdin = typeof body.stdin === "string" ? body.stdin : "";
  if (!code.trim())
    return NextResponse.json(
      { error: "Nothing to run: the editor is empty" },
      { status: 400 },
    );
  if (code.length > MAX_CODE)
    return NextResponse.json(
      { error: `Code is too long (max ${MAX_CODE / 1000}k characters)` },
      { status: 413 },
    );
  if (stdin.length > MAX_STDIN)
    return NextResponse.json({ error: "Input is too long" }, { status: 413 });

  const started = Date.now();
  try {
    const result = await runInSandbox(language, code, stdin);
    return NextResponse.json({ ...result, timeMs: Date.now() - started });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Code runner failed";
    const timedOut = /abort|timeout/i.test(message);
    return NextResponse.json(
      {
        error: timedOut
          ? "The sandbox took too long to respond. Try again in a moment."
          : /^busy:/.test(message)
            ? "The code runner is busy right now. Wait a few seconds and run again; your code is still here."
            : `Code runner unavailable: ${message}`,
      },
      { status: 502 },
    );
  }
}
