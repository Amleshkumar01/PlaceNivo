"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "./AuthProvider";

/** Solved DSA problem ids for the signed-in user, with an optimistic toggle. */
export function useDsaProgress() {
  const router = useRouter();
  const { status, user, refreshStreak } = useAuth();
  const userId = user?.id;
  const [solved, setSolved] = useState<Set<string>>(() => new Set());
  const [loadedFor, setLoadedFor] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) return;
    let ignore = false;
    createClient()
      .from("dsa_solved")
      .select("problem_id")
      .then(({ data }) => {
        if (ignore || !data) return;
        setSolved(new Set(data.map((r) => r.problem_id)));
        setLoadedFor(userId);
      });
    return () => {
      ignore = true;
    };
  }, [userId]);

  const toggle = useCallback(
    async (id: string) => {
      if (status === "loading") return;
      if (status === "signed-out") {
        router.push(`/login?next=${encodeURIComponent("/dsa#sheet")}`);
        return;
      }
      const next = !solved.has(id);
      const apply = (on: boolean) =>
        setSolved((prev) => {
          const s = new Set(prev);
          if (on) s.add(id);
          else s.delete(id);
          return s;
        });
      apply(next);
      const { error } = await createClient().rpc("set_dsa_solved", { p_problem_id: id, p_solved: next });
      if (error) apply(!next);
      else refreshStreak();
    },
    [status, solved, router, refreshStreak],
  );

  const ready = Boolean(userId) && loadedFor === userId;
  return {
    solved: userId ? solved : new Set<string>(),
    ready,
    signedIn: status === "signed-in",
    signedOut: status === "signed-out",
    toggle,
  };
}
