"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/components/auth/AuthProvider";
import { Icon } from "@/components/Icon";
import { judgeLanguages, type JudgeLang, type JudgeProblem } from "@/data/dsaJudge";
import { CodeEditor } from "./CodeEditor";

type CaseResult = { index: number; pass: boolean; input: string; expected: string; got: string; error?: string };
type RunState = { phase: "idle" | "running" | "done"; label: string; results: CaseResult[]; allPassed: boolean };

async function runOne(language: JudgeLang, code: string, stdin: string): Promise<{ out: string; error?: string }> {
  const res = await fetch("/api/run", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ language, code, stdin }),
  });
  const data = await res.json();
  if (!res.ok) return { out: "", error: data.error ?? "Run failed." };
  if (data.compileError) return { out: "", error: `Compile error:\n${String(data.compileError).trim()}` };
  if (data.timedOut) return { out: "", error: "Time limit exceeded." };
  if (data.stderr && !String(data.stdout).trim()) return { out: "", error: String(data.stderr).trim() };
  return { out: String(data.stdout ?? "").trim() };
}

export function CodeRunner({ problem, problemName }: { problem: JudgeProblem; problemName: string }) {
  const router = useRouter();
  const { status, refreshStreak } = useAuth();
  const [lang, setLang] = useState<JudgeLang>("python");
  const [code, setCode] = useState(problem.starters.python);
  const [run, setRun] = useState<RunState>({ phase: "idle", label: "", results: [], allPassed: false });
  const [solved, setSolved] = useState(false);
  const storageKey = (l: JudgeLang) => `pn-code:${problem.id}:${l}`;

  // Hydrate the editor from saved code after mount (reading localStorage during
  // render would cause an SSR/client mismatch), and when the language changes.
  useEffect(() => {
    const saved = typeof window !== "undefined" ? window.localStorage.getItem(storageKey(lang)) : null;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCode(saved ?? problem.starters[lang]);
    setRun({ phase: "idle", label: "", results: [], allPassed: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, problem.id]);

  const update = useCallback(
    (v: string) => {
      setCode(v);
      try {
        window.localStorage.setItem(storageKey(lang), v);
      } catch {
        /* storage full or blocked: edits just won't persist */
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lang, problem.id],
  );

  const resetCode = () => {
    update(problem.starters[lang]);
    setRun({ phase: "idle", label: "", results: [], allPassed: false });
  };

  const execute = async (mode: "run" | "submit") => {
    const cases = mode === "run" ? problem.tests.filter((t) => !t.hidden) : problem.tests;
    const results: CaseResult[] = [];
    setRun({ phase: "running", label: `Running test 1 of ${cases.length}…`, results: [], allPassed: false });

    for (let i = 0; i < cases.length; i++) {
      setRun((r) => ({ ...r, label: `Running test ${i + 1} of ${cases.length}…` }));
      const t = cases[i];
      const { out, error } = await runOne(lang, code, t.stdin);
      const pass = !error && out === t.expected.trim();
      results.push({
        index: i + 1,
        pass,
        input: t.hidden && mode === "submit" ? "(hidden)" : t.stdin,
        expected: t.hidden && mode === "submit" ? "(hidden)" : t.expected,
        got: error ? error : out || "(no output)",
        error,
      });
      setRun((r) => ({ ...r, results: [...results] }));
      if (error) break; // compile/runtime error: no point running the rest
    }

    const allPassed = results.length === cases.length && results.every((r) => r.pass);
    setRun({ phase: "done", label: "", results, allPassed });

    if (mode === "submit" && allPassed) {
      if (status !== "signed-in") {
        router.push(`/login?next=${encodeURIComponent(`/dsa/${problem.id}#solve`)}`);
        return;
      }
      const { error } = await createClient().rpc("set_dsa_solved", { p_problem_id: problem.id, p_solved: true });
      if (!error) {
        setSolved(true);
        refreshStreak();
      }
    }
  };

  const busy = run.phase === "running";

  const passedCount = run.results.filter((r) => r.pass).length;

  return (
    <div id="solve" className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 shadow-xl">
      <div className="flex items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-2 sm:px-3">
        <div className="flex" role="tablist" aria-label="Language">
          {judgeLanguages.map((l) => (
            <button
              key={l.id}
              type="button"
              role="tab"
              aria-selected={lang === l.id}
              onClick={() => setLang(l.id)}
              className={`border-b-2 px-3 py-2.5 text-sm font-semibold transition sm:px-4 ${
                lang === l.id ? "border-brand-500 text-white" : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={resetCode}
          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-400 hover:bg-slate-800 hover:text-slate-200"
        >
          <Icon name="arrow" className="h-3.5 w-3.5 -scale-x-100" /> Reset
        </button>
      </div>

      <CodeEditor value={code} onChange={update} language={lang} ariaLabel={`${problemName} solution in ${lang}`} />

      <div className="flex flex-wrap items-center gap-2 border-t border-slate-800 bg-slate-900/80 px-3 py-2.5">
        <button
          type="button"
          onClick={() => execute("run")}
          disabled={busy}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2 text-sm font-semibold text-slate-100 transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Icon name="code" className="h-4 w-4" /> Run
        </button>
        <button
          type="button"
          onClick={() => execute("submit")}
          disabled={busy}
          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Icon name="check" className="h-4 w-4" /> Submit
        </button>
        {busy && (
          <span className="inline-flex items-center gap-2 text-sm text-slate-300" aria-live="polite">
            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-slate-600 border-t-brand-400" />
            {run.label}
          </span>
        )}
        <span className="ml-auto hidden text-xs text-slate-500 sm:block">Runs in a sandbox · first run takes a few seconds</span>
      </div>

      <div className="border-t border-slate-800 bg-slate-950">
        <div className="flex items-center justify-between px-3 py-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">Console</p>
          {run.phase === "done" && (
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${run.allPassed ? "bg-emerald-500/15 text-emerald-400" : "bg-rose-500/15 text-rose-400"}`}>
              {passedCount} / {run.results.length} passed
            </span>
          )}
        </div>
        <div className="max-h-80 overflow-auto px-3 pb-3" aria-live="polite">
          {run.phase === "idle" && (
            <p className="py-6 text-center font-mono text-sm text-slate-600">Write your solution, then press Run to test it on the examples.</p>
          )}
          {run.phase === "done" && run.allPassed && (
            <div className="mb-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-300">
              <p className="flex items-center gap-2 font-semibold">
                <Icon name="trophy" className="h-4 w-4" /> Accepted — all {run.results.length} tests passed!
              </p>
              {solved && <p className="mt-1 text-emerald-400/90">Marked as solved and added to your streak. 🔥</p>}
              {!solved && status !== "signed-in" && <p className="mt-1 text-emerald-400/90">Log in to save this as solved and build your streak.</p>}
            </div>
          )}
          <ul className="space-y-2">
            {run.results.map((r) => (
              <li key={r.index} className={`rounded-lg border p-3 font-mono text-xs ${r.pass ? "border-emerald-500/20 bg-emerald-500/5" : "border-rose-500/20 bg-rose-500/5"}`}>
                <p className={`flex items-center gap-2 text-sm font-semibold ${r.pass ? "text-emerald-400" : "text-rose-400"}`}>
                  <Icon name={r.pass ? "check" : "close"} className="h-4 w-4" />
                  Test case {r.index}: {r.pass ? "Passed" : "Failed"}
                </p>
                {!r.pass && (
                  <dl className="mt-2 grid gap-1.5 text-slate-400">
                    {r.input !== "(hidden)" && (
                      <div className="flex gap-2"><dt className="shrink-0 text-slate-500">Input</dt><dd className="whitespace-pre-wrap break-all text-slate-300">{r.input.replace(/\n/g, " ⏎ ")}</dd></div>
                    )}
                    {r.expected !== "(hidden)" && (
                      <div className="flex gap-2"><dt className="shrink-0 text-slate-500">Expected</dt><dd className="whitespace-pre-wrap break-all text-emerald-300">{r.expected}</dd></div>
                    )}
                    <div className="flex gap-2"><dt className="shrink-0 text-slate-500">Output</dt><dd className="whitespace-pre-wrap break-all text-rose-300">{r.got}</dd></div>
                  </dl>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
