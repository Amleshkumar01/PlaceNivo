import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { computeStreak, todayKey } from "@/lib/streak";
import { dsaProblems } from "@/data/dsa";
import { Icon, type IconName } from "@/components/Icon";
import { ActivityHeatmap } from "@/components/dashboard/ActivityHeatmap";
import { SignOutButton } from "@/components/dashboard/SignOutButton";

export const metadata: Metadata = {
  title: "My dashboard",
  description: "Your PlaceNivo practice streak, activity calendar and DSA progress.",
  robots: { index: false, follow: false },
};

export default function DashboardPage() {
  return (
    <section className="bg-hero min-h-[70vh] border-b border-slate-200/70">
      <div className="container-page py-10 sm:py-14">
        <Suspense fallback={<DashboardSkeleton />}>
          <Dashboard />
        </Suspense>
      </div>
    </section>
  );
}

function DashboardSkeleton() {
  return (
    <div className="animate-pulse space-y-6" aria-label="Loading your dashboard">
      <div className="h-9 w-64 rounded-lg bg-slate-200" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => <div key={i} className="h-28 rounded-2xl bg-slate-200/70" />)}
      </div>
      <div className="h-48 rounded-2xl bg-slate-200/70" />
    </div>
  );
}

const problemName = new Map(dsaProblems.map((p) => [p.id, p.name]));
const kindMeta: Record<string, { label: string; icon: IconName; color: string }> = {
  dsa: { label: "DSA", icon: "code", color: "bg-brand-600" },
  aptitude: { label: "Aptitude", icon: "calculator", color: "bg-accent-600" },
  interview: { label: "Interview", icon: "mic", color: "bg-emerald-600" },
};

function describe(kind: string, ref: string): string {
  if (kind === "dsa") return `Solved ${problemName.get(ref) ?? ref}`;
  if (kind === "aptitude") {
    const topic = ref.split("/").filter(Boolean).pop() ?? ref;
    return `Finished aptitude practice: ${topic.replace(/-/g, " ")}`;
  }
  return `Completed a mock interview (${ref})`;
}

async function Dashboard() {
  const user = await requireUser("/dashboard");
  const supabase = await createClient();
  const [days, solved, recent] = await Promise.all([
    supabase.rpc("activity_days"),
    supabase.from("dsa_solved").select("problem_id", { count: "exact", head: true }),
    supabase.from("activity_events").select("kind, ref, day, created_at").order("created_at", { ascending: false }).limit(8),
  ]);

  const today = todayKey();
  const rows = days.data ?? [];
  const counts = new Map(rows.map((d) => [d.day, d.total]));
  const streak = computeStreak(counts.keys(), today);
  const totals = rows.reduce((t, d) => ({ dsa: t.dsa + d.dsa, aptitude: t.aptitude + d.aptitude, interview: t.interview + d.interview }), { dsa: 0, aptitude: 0, interview: 0 });
  const solvedCount = solved.count ?? 0;
  const solvedPct = Math.round((solvedCount / dsaProblems.length) * 100);
  const loadError = days.error;

  const stats: { label: string; value: string; sub: string; icon: IconName; tone: string }[] = [
    { label: "Current streak", value: `${streak.current} day${streak.current === 1 ? "" : "s"}`, sub: streak.doneToday ? "Done for today" : streak.current ? "Practise today to keep it" : "Solve one problem to start", icon: "flame", tone: streak.doneToday ? "bg-orange-500" : "bg-slate-400" },
    { label: "Longest streak", value: `${streak.longest} day${streak.longest === 1 ? "" : "s"}`, sub: "Your best run so far", icon: "trophy", tone: "bg-amber-500" },
    { label: "Active days", value: String(streak.activeDays), sub: "Days with any practice", icon: "calendar", tone: "bg-accent-600" },
    { label: "DSA solved", value: `${solvedCount} / ${dsaProblems.length}`, sub: `${solvedPct}% of the sheet`, icon: "code", tone: "bg-brand-600" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">Hi, {user.name.split(" ")[0]} 👋</h1>
          <p className="mt-2 text-slate-600">
            {streak.doneToday ? "You've practised today. Great work, come back tomorrow!" : "One problem a day keeps the streak alive."}
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/dsa#sheet" className="btn btn-primary">Practise now <Icon name="arrow" className="h-4 w-4" /></Link>
          <SignOutButton />
        </div>
      </div>

      {loadError && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
          <p>
            Couldn&apos;t load your activity. If you just set up Supabase, run{" "}
            <code>supabase/migrations/0001_auth_streaks.sql</code> (the whole file) in the SQL Editor, then reload.
          </p>
          <p className="mt-1 font-mono text-xs text-amber-700">
            {loadError.code ? `${loadError.code}: ` : ""}
            {loadError.message}
          </p>
        </div>
      )}

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <li key={s.label} className="card p-5">
            <div className="flex items-center gap-3">
              <span className={`icon-tile h-10 w-10 ${s.tone}`}><Icon name={s.icon} className="h-5 w-5" /></span>
              <p className="text-sm font-medium text-slate-600">{s.label}</p>
            </div>
            <p className="mt-3 text-2xl font-bold text-brand-900">{s.value}</p>
            <p className="mt-1 text-xs text-slate-500">{s.sub}</p>
          </li>
        ))}
      </ul>

      <div className="card p-5 sm:p-6">
        <h2 className="h3">Practice calendar</h2>
        <div className="mt-3">
          <ActivityHeatmap counts={counts} today={today} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="card p-5 sm:p-6">
          <h2 className="h3">What you practised</h2>
          <ul className="mt-4 space-y-4">
            {(["dsa", "aptitude", "interview"] as const).map((k) => {
              const max = Math.max(1, totals.dsa, totals.aptitude, totals.interview);
              return (
                <li key={k}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700">{kindMeta[k].label}</span>
                    <span className="font-semibold text-brand-900">{totals[k]}</span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className={`h-full rounded-full ${kindMeta[k].color}`} style={{ width: `${(totals[k] / max) * 100}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="card p-5 sm:p-6">
          <h2 className="h3">Recent activity</h2>
          {recent.data?.length ? (
            <ul className="mt-4 divide-y divide-slate-100">
              {recent.data.map((e) => (
                <li key={`${e.kind}-${e.ref}-${e.day}`} className="flex items-center gap-3 py-3">
                  <span className={`icon-tile h-8 w-8 shrink-0 ${kindMeta[e.kind]?.color ?? "bg-slate-400"}`}>
                    <Icon name={kindMeta[e.kind]?.icon ?? "check"} className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1 truncate text-sm text-slate-800">{describe(e.kind, e.ref)}</span>
                  <span className="shrink-0 text-xs text-slate-500">{e.day}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-4 text-sm text-slate-600">
              <p>No activity yet. Each of these counts towards your streak:</p>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                <li>Tick a problem as solved on the <Link href="/dsa#sheet" className="link">DSA sheet</Link></li>
                <li>Finish a set on any <Link href="/aptitude" className="link">aptitude topic</Link></li>
                <li>Complete a <Link href="/mock-interview" className="link">mock interview</Link></li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
