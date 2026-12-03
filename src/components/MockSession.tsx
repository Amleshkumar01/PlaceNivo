"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { useAuth, type LogResult } from "./auth/AuthProvider";
import { StreakNote } from "./auth/StreakNote";

export type MockQuestion = { id: string; q: string; kind: "HR" | "Technical"; subject: string; hint: string };
type SetId = "hr" | "technical" | "mixed";
type Rating = "good" | "okay" | "practice";

const sets: { id: SetId; label: string; seconds: number; note: string }[] = [
  { id: "hr", label: "HR round", seconds: 90, note: "90 seconds per answer" },
  { id: "technical", label: "Technical round", seconds: 120, note: "2 minutes per answer" },
  { id: "mixed", label: "Mixed (HR + technical)", seconds: 120, note: "2 minutes per answer" },
];
const counts = [3, 5, 8];
const ratingLabel: Record<Rating, string> = { good: "Confident", okay: "Okay", practice: "Needs practice" };
const ratingStyle: Record<Rating, string> = {
  good: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  okay: "bg-amber-50 text-amber-800 ring-amber-200",
  practice: "bg-rose-50 text-rose-700 ring-rose-200",
};

function shuffle<T>(arr: T[]) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const fmt = (s: number) => `${Math.floor(Math.abs(s) / 60)}:${String(Math.abs(s) % 60).padStart(2, "0")}`;

export function MockSession({ questions }: { questions: MockQuestion[] }) {
  const [setId, setSetId] = useState<SetId>("mixed");
  const [count, setCount] = useState(5);
  const [queue, setQueue] = useState<MockQuestion[] | null>(null);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"answer" | "review">("answer");
  const [left, setLeft] = useState(0);
  const [results, setResults] = useState<{ q: MockQuestion; rating: Rating; used: number }[]>([]);
  const topRef = useRef<HTMLDivElement>(null);
  const { logActivity } = useAuth();
  const [saved, setSaved] = useState<LogResult | null>(null);

  const config = sets.find((s) => s.id === setId)!;
  const current = queue?.[index];
  const done = queue !== null && index >= queue.length;

  useEffect(() => {
    if (!current || phase !== "answer") return;
    const t = window.setInterval(() => setLeft((s) => s - 1), 1000);
    return () => window.clearInterval(t);
  }, [current, phase]);

  const begin = (list: MockQuestion[]) => {
    setQueue(list);
    setIndex(0);
    setResults([]);
    setPhase("answer");
    setLeft(config.seconds);
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const start = () => {
    const pool = questions.filter((q) => setId === "mixed" || q.kind === (setId === "hr" ? "HR" : "Technical"));
    let picked = shuffle(pool);
    if (setId === "mixed") {
      // Keep a fair mix: alternate HR and technical where possible.
      const hr = picked.filter((q) => q.kind === "HR");
      const tech = picked.filter((q) => q.kind === "Technical");
      picked = [];
      while (hr.length || tech.length) {
        if (hr.length) picked.push(hr.shift()!);
        if (tech.length) picked.push(tech.shift()!);
      }
    }
    begin(picked.slice(0, count));
  };

  const rate = (rating: Rating) => {
    if (!current || !queue) return;
    const all = [...results, { q: current, rating, used: config.seconds - left }];
    if (index === queue.length - 1) {
      const confident = all.filter((r) => r.rating === "good").length;
      setSaved(null);
      logActivity("interview", setId, (confident / all.length) * 100).then(setSaved);
    }
    setResults((r) => [...r, { q: current, rating, used: config.seconds - left }]);
    setIndex((i) => i + 1);
    setPhase("answer");
    setLeft(config.seconds);
  };

  const quit = () => {
    setQueue(null);
    setResults([]);
  };

  return (
    <div ref={topRef} className="scroll-mt-24">
      {!queue ? (
        <div className="card">
          <div className="grid gap-6 md:grid-cols-2">
            <fieldset>
              <legend className="text-sm font-semibold text-brand-900">1. Choose a round</legend>
              <div className="mt-3 grid gap-2">
                {sets.map((s) => (
                  <label
                    key={s.id}
                    className={`flex min-h-12 cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-sm transition ${setId === s.id ? "border-brand-500 bg-brand-50" : "border-slate-200 hover:border-brand-200"}`}
                  >
                    <span className="flex items-center gap-2.5">
                      <input type="radio" name="mock-set" value={s.id} checked={setId === s.id} onChange={() => setSetId(s.id)} className="accent-brand-600" />
                      <span className="font-medium text-brand-900">{s.label}</span>
                    </span>
                    <span className="text-xs text-slate-500">{s.note}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="text-sm font-semibold text-brand-900">2. Number of questions</legend>
              <div className="mt-3 flex gap-2">
                {counts.map((c) => (
                  <label
                    key={c}
                    className={`flex min-h-12 flex-1 cursor-pointer items-center justify-center rounded-xl border text-sm font-semibold transition ${count === c ? "border-brand-500 bg-brand-50 text-brand-800" : "border-slate-200 text-slate-700 hover:border-brand-200"}`}
                  >
                    <input type="radio" name="mock-count" value={c} checked={count === c} onChange={() => setCount(c)} className="sr-only" />
                    {c}
                  </label>
                ))}
              </div>
              <p className="mt-4 text-sm text-slate-600">
                Answer each question out loud, as if the interviewer is in front of you. Recording yourself on your phone
                helps even more. When you finish, read the hint and rate your answer honestly.
              </p>
            </fieldset>
          </div>
          <button type="button" onClick={start} className="btn btn-primary mt-6 w-full sm:w-auto" data-testid="mock-start">
            Start mock interview <Icon name="arrow" className="h-4 w-4" />
          </button>
          <p className="mt-3 text-xs text-slate-500">Runs in your browser. Nothing is recorded. If you are logged in, only the finished session and your score count towards your streak.</p>
        </div>
      ) : done ? (
        <>
          <Summary results={results} onRetry={(list) => begin(list)} onNew={quit} />
          <StreakNote result={saved} />
        </>
      ) : (
        current && (
          <div className="card" data-testid="mock-question">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold text-slate-500">
                Question {index + 1} of {queue.length} · <span className="text-brand-700">{current.subject}</span>
              </p>
              <p
                className={`rounded-full px-3 py-1 font-mono text-sm font-semibold ring-1 ${left > 15 ? "bg-brand-50 text-brand-800 ring-brand-200" : left > 0 ? "bg-amber-50 text-amber-800 ring-amber-200" : "bg-rose-50 text-rose-700 ring-rose-200"}`}
                role="timer"
                aria-live="off"
                data-testid="mock-timer"
              >
                {left >= 0 ? fmt(left) : `+${fmt(left)} over`}
              </p>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
              <div
                className={`h-full rounded-full transition-[width] duration-1000 ease-linear ${left > 15 ? "bg-brand-600" : left > 0 ? "bg-amber-500" : "bg-rose-500"}`}
                style={{ width: `${Math.max(0, (left / config.seconds) * 100)}%` }}
              />
            </div>
            <h3 className="mt-5 text-xl font-bold text-brand-900 sm:text-2xl">{current.q}</h3>

            {phase === "answer" ? (
              <>
                <p className="mt-3 text-sm text-slate-600">
                  {left > 0 ? "Answer out loud now. Press the button when you finish." : "Time is up. Wrap up in one sentence, then continue."}
                </p>
                <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                  <button type="button" className="btn btn-primary" onClick={() => setPhase("review")}>
                    I&apos;ve answered: show hint
                  </button>
                  <button type="button" className="btn btn-secondary" onClick={quit}>
                    End session
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="mt-4 rounded-xl bg-brand-50/70 p-4 text-sm text-slate-700 ring-1 ring-brand-100">
                  <p className="font-semibold text-brand-900">What a good answer covers</p>
                  <p className="mt-1 whitespace-pre-line">{current.hint}</p>
                </div>
                <p className="mt-5 text-sm font-semibold text-brand-900">How did your answer go?</p>
                <div className="mt-2 grid gap-2 sm:grid-cols-3">
                  {(Object.keys(ratingLabel) as Rating[]).map((r) => (
                    <button key={r} type="button" onClick={() => rate(r)} className={`btn ring-1 ${ratingStyle[r]}`}>
                      {ratingLabel[r]}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )
      )}
    </div>
  );
}

function Summary({
  results,
  onRetry,
  onNew,
}: {
  results: { q: MockQuestion; rating: Rating; used: number }[];
  onRetry: (list: MockQuestion[]) => void;
  onNew: () => void;
}) {
  const weak = results.filter((r) => r.rating === "practice").map((r) => r.q);
  const good = results.filter((r) => r.rating === "good").length;
  return (
    <div className="card" data-testid="mock-summary">
      <h3 className="h3">Session summary</h3>
      <p className="mt-1 text-sm text-slate-600">
        You rated {good} of {results.length} answers as confident.{" "}
        {weak.length ? "Practise the red ones again tomorrow, out loud." : "Try a longer session or a different round next."}
      </p>
      <ul className="mt-4 divide-y divide-slate-100">
        {results.map((r) => (
          <li key={r.q.id} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <span className="min-w-0 text-sm text-slate-800">{r.q.q}</span>
            <span className="flex shrink-0 items-center gap-2 text-xs">
              <span className="font-mono text-slate-500">{fmt(r.used)}</span>
              <span className={`badge ring-1 ${ratingStyle[r.rating]}`}>{ratingLabel[r.rating]}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        {weak.length > 0 && (
          <button type="button" className="btn btn-primary" onClick={() => onRetry(weak)}>
            Retry the {weak.length} weak answer{weak.length > 1 ? "s" : ""}
          </button>
        )}
        <button type="button" className="btn btn-secondary" onClick={onNew}>
          New session
        </button>
      </div>
    </div>
  );
}
