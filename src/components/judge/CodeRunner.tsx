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

  return (
    <div id="solve" className="scroll-mt-24">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1" role="tablist" aria-label="Language">
          {judgeLanguages.map((l) => (
            <button
              key={l.id}
              type="button"
              role="tab"
              aria-selected={lang === l.id}
              onClick={() => setLang(l.id)}
              className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${lang === l.id ? "bg-white text-brand-700 shadow-sm" : "text-slate-600 hover:text-brand-900"}`}
            >
              {l.label}
            </button>
          ))}
        </div>
        <button type="button" onClick={resetCode} className="tap text-sm font-medium text-slate-500 hover:text-brand-700">
          Reset code
        </button>
      </div>

      <div className="mt-3">
        <CodeEditor value={code} onChange={update} ariaLabel={`${problemName} solution in ${lang}`} />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => execute("run")} disabled={busy} className="btn btn-secondary disabled:opacity-60">
          <Icon name="code" className="h-4 w-4" /> Run examples
        </button>
        <button type="button" onClick={() => execute("submit")} disabled={busy} className="btn btn-primary disabled:opacity-60">
          {busy ? "Running…" : "Submit"} <Icon name="arrow" className="h-4 w-4" />
        </button>
        {busy && <span className="text-sm text-slate-500" aria-live="polite">{run.label}</span>}
        <span className="text-xs text-slate-400">Runs in a sandbox. First run can take a few seconds.</span>
      </div>

      {run.phase === "done" && (
        <div className="mt-4" aria-live="polite">
          {run.allPassed ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
              <p className="flex items-center gap-2 font-semibold">
                <Icon name="check" className="h-5 w-5" /> All {run.results.length} tests passed!
              </p>
              {solved && <p className="mt-1">Marked as solved and added to your streak. 🔥</p>}
              {!solved && status !== "signed-in" && (
                <p className="mt-1">Log in to save this as solved and build your streak.</p>
              )}
            </div>
          ) : (
            <p className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm font-semibold text-rose-800">
              {run.results.filter((r) => r.pass).length} / {run.results.length} tests passed. Keep going.
            </p>
          )}

          <ul className="mt-3 space-y-2">
            {run.results.map((r) => (
              <li key={r.index} className={`rounded-xl border p-3 text-sm ${r.pass ? "border-emerald-200 bg-emerald-50/60" : "border-rose-200 bg-rose-50/60"}`}>
                <p className="flex items-center gap-2 font-semibold text-slate-700">
                  <Icon name={r.pass ? "check" : "close"} className={`h-4 w-4 ${r.pass ? "text-emerald-600" : "text-rose-600"}`} />
                  Test {r.index}: {r.pass ? "Passed" : "Failed"}
                </p>
                {!r.pass && (
                  <dl className="mt-2 grid gap-1 font-mono text-xs text-slate-600">
                    {r.input !== "(hidden)" && (
                      <div><dt className="inline font-semibold">Input: </dt><dd className="inline whitespace-pre-wrap">{r.input.replace(/\n/g, " ⏎ ")}</dd></div>
                    )}
                    {r.expected !== "(hidden)" && (
                      <div><dt className="inline font-semibold">Expected: </dt><dd className="inline">{r.expected}</dd></div>
                    )}
                    <div><dt className="inline font-semibold">Got: </dt><dd className="inline whitespace-pre-wrap text-rose-700">{r.got}</dd></div>
                  </dl>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
