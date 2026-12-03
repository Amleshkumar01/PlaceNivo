import { NextResponse, type NextRequest } from "next/server";

// Runs user code in a sandbox via the free Paiza.IO API (api_key=guest, no key
// needed). We proxy it so the browser never calls Paiza directly. Paiza isolates
// each run, so untrusted code is safe here. Flow: create a run, then poll it.

const BASE = "https://api.paiza.io";
const LANG_MAP: Record<string, string> = { python: "python3", java: "java", cpp: "cpp" };

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function POST(request: NextRequest) {
  let body: { language?: string; code?: string; stdin?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const language = LANG_MAP[body.language ?? ""];
  const code = body.code ?? "";
  if (!language) return NextResponse.json({ error: "Unsupported language." }, { status: 400 });
  if (typeof code !== "string" || code.length === 0) return NextResponse.json({ error: "No code to run." }, { status: 400 });
  if (code.length > 50_000) return NextResponse.json({ error: "Code is too long." }, { status: 413 });

  try {
    const created = await fetchJson(`${BASE}/runners/create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ source_code: code, language, input: body.stdin ?? "", api_key: "guest" }),
    });
    if (created?.error || !created?.id) {
      return NextResponse.json({ error: "Could not start the run. Try again in a moment." }, { status: 502 });
    }

    // Poll for the result (Paiza finishes most runs in 1-3s).
    let details: PaizaDetails | null = null;
    for (let i = 0; i < 24; i++) {
      await sleep(600);
      details = (await fetchJson(`${BASE}/runners/get_details?id=${created.id}&api_key=guest`)) as PaizaDetails;
      if (details?.status === "completed") break;
    }
    if (!details || details.status !== "completed") {
      return NextResponse.json({ error: "The run took too long. Try again." }, { status: 504 });
    }

    const compileError = details.build_result === "failure" ? (details.build_stderr || details.build_stdout || "") : "";
    return NextResponse.json({
      stdout: details.stdout ?? "",
      stderr: details.stderr ?? "",
      exitCode: details.exit_code ?? null,
      timedOut: details.result === "timeout",
      compileError,
    });
  } catch {
    return NextResponse.json({ error: "The code runner is unreachable. Try again." }, { status: 502 });
  }
}

type PaizaDetails = {
  status?: string;
  build_result?: string | null;
  build_stdout?: string;
  build_stderr?: string;
  stdout?: string;
  stderr?: string;
  exit_code?: number | null;
  result?: string;
};

async function fetchJson(url: string, init?: RequestInit) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15_000);
  try {
    const res = await fetch(url, { ...init, signal: controller.signal, cache: "no-store" });
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}
