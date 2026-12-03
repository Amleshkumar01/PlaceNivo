"use client";

import Link from "next/link";
import { Icon } from "@/components/Icon";
import type { LogResult } from "./AuthProvider";

/** One-line feedback after finishing a practice set: saved to streak, or log in to save. */
export function StreakNote({ result }: { result: LogResult | null }) {
  if (result === "saved") {
    return (
      <p role="status" className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1 text-sm font-semibold text-orange-700 ring-1 ring-orange-200">
        <Icon name="flame" className="h-4 w-4" /> Saved to your streak
      </p>
    );
  }
  if (result === "guest") {
    return (
      <p className="mt-3 text-sm text-slate-600">
        <Link href="/signup" className="link font-semibold">Sign up free</Link> to save this to a daily streak.
      </p>
    );
  }
  if (result === "error") return <p role="status" className="mt-3 text-sm text-rose-700">Couldn&apos;t save to your streak. Check your connection.</p>;
  return null;
}
