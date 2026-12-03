import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "./supabase/server";
import { supabaseConfigured } from "./supabase/config";

export type SessionUser = { id: string; email: string; name: string; avatarUrl: string | null };

/**
 * Data Access Layer: the verified current user, or null.
 * getClaims() checks the JWT signature, so a forged cookie is rejected.
 * cache() dedupes the call within one request.
 */
export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  if (!supabaseConfigured) return null;
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims?.sub) return null;

  const meta = (claims.user_metadata ?? {}) as Record<string, unknown>;
  const email = typeof claims.email === "string" ? claims.email : "";
  const name =
    (typeof meta.full_name === "string" && meta.full_name) ||
    (typeof meta.name === "string" && meta.name) ||
    (typeof meta.user_name === "string" && meta.user_name) ||
    email.split("@")[0] ||
    "Student";
  const avatar = typeof meta.avatar_url === "string" ? meta.avatar_url : null;

  return { id: claims.sub, email, name, avatarUrl: avatar };
});

/** Same as getCurrentUser, but redirects to /login when signed out. */
export async function requireUser(next = "/dashboard"): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(next)}`);
  return user;
}
