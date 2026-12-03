"use client";

import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";
import { supabaseConfigured } from "@/lib/supabase/config";
import type { ActivityKind } from "@/lib/supabase/types";
import { computeStreak, todayKey, type StreakStats } from "@/lib/streak";

type Status = "loading" | "signed-in" | "signed-out";

export type LogResult = "saved" | "guest" | "error";

type AuthContextValue = {
  status: Status;
  user: User | null;
  streak: StreakStats | null;
  refreshStreak: () => Promise<void>;
  logActivity: (kind: ActivityKind, ref: string, score?: number) => Promise<LogResult>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [status, setStatus] = useState<Status>(supabaseConfigured ? "loading" : "signed-out");
  const [user, setUser] = useState<User | null>(null);
  const [streak, setStreak] = useState<StreakStats | null>(null);

  useEffect(() => {
    if (!supabaseConfigured) return;
    const supabase = createClient();
    // getSession() reads the local cookie (no network), so the header renders fast.
    // It is only used for UI. Anything that reads or writes data is checked by the
    // database (RLS + auth.uid()) or by getClaims() on the server.
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setStatus(data.session ? "signed-in" : "signed-out");
    });
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      // Keep this callback synchronous: awaiting Supabase calls here can deadlock the client.
      setUser(session?.user ?? null);
      setStatus(session ? "signed-in" : "signed-out");
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const userId = user?.id;

  const refreshStreak = useCallback(async () => {
    if (!userId) return;
    const { data, error } = await createClient().rpc("activity_days");
    if (error || !data) return;
    setStreak(computeStreak(data.map((d) => d.day), todayKey()));
  }, [userId]);

  useEffect(() => {
    if (!userId) return;
    let ignore = false;
    createClient()
      .rpc("activity_days")
      .then(({ data }) => {
        if (!ignore && data) setStreak(computeStreak(data.map((d) => d.day), todayKey()));
      });
    return () => {
      ignore = true;
    };
  }, [userId]);

  const logActivity = useCallback(
    async (kind: ActivityKind, ref: string, score?: number): Promise<LogResult> => {
      if (!userId) return "guest";
      const { error } = await createClient().rpc("log_activity", {
        p_kind: kind,
        p_ref: ref.slice(0, 120),
        p_score: score === undefined ? null : Math.max(0, Math.min(100, Math.round(score))),
      });
      if (error) return "error";
      await refreshStreak();
      return "saved";
    },
    [userId, refreshStreak],
  );

  const signOut = useCallback(async () => {
    await createClient().auth.signOut();
    setStreak(null);
    router.push("/");
    router.refresh();
  }, [router]);

  const value = useMemo<AuthContextValue>(
    () => ({ status, user, streak: userId ? streak : null, refreshStreak, logActivity, signOut }),
    [status, user, userId, streak, refreshStreak, logActivity, signOut],
  );

  return <AuthContext value={value}>{children}</AuthContext>;
}

export function useAuth(): AuthContextValue {
  const ctx = use(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

/** Display name from Supabase user metadata (email signup, Google or GitHub). */
export function displayName(user: User | null): string {
  const m = (user?.user_metadata ?? {}) as Record<string, unknown>;
  const pick = [m.full_name, m.name, m.user_name].find((v) => typeof v === "string" && v);
  return (pick as string | undefined) ?? user?.email?.split("@")[0] ?? "Student";
}
