import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { companies } from "@/data/companies";
import { solvedIds } from "@/data/dsaSolutions";
import { judgeIds } from "@/data/judgeIds";

const knownCompanies = new Set(companies.map((c) => c.slug));
const knownDsa = new Set<string>([...solvedIds, ...judgeIds]);

/**
 * Unknown company slugs and unknown DSA solution ids must return a real HTTP 404
 * (not a soft 404), so search engines never index /companies/<typo> or /dsa/<typo>.
 */
function unknownSlug(path: string): boolean {
  const parts = path.split("/");
  if (parts.length !== 3 || (parts[1] !== "companies" && parts[1] !== "dsa")) return false;
  const id = parts[2].toLowerCase();
  if (!id) return false;
  return !(parts[1] === "companies" ? knownCompanies : knownDsa).has(id);
}

const PROTECTED = ["/dashboard"];
const GUEST_ONLY = ["/login", "/signup"];

const matches = (path: string, list: string[]) => list.some((p) => path === p || path.startsWith(`${p}/`));

export async function proxy(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const path = request.nextUrl.pathname;
  if (unknownSlug(path)) return NextResponse.rewrite(new URL("/__page-not-found", request.url));

  const isProtected = matches(path, PROTECTED);
  const isGuestOnly = matches(path, GUEST_ONLY);

  // Fast path: visitors with no Supabase session cookie skip all auth work.
  const hasSession = request.cookies.getAll().some((c) => c.name.startsWith("sb-") && c.name.includes("-auth-token"));
  if (!url || !key || (!hasSession && !isProtected)) {
    return NextResponse.next({ request });
  }

  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => supabaseResponse.cookies.set(name, value, options));
        Object.entries(headers).forEach(([k, v]) => supabaseResponse.headers.set(k, v));
      },
    },
  });

  // Do not run code between createServerClient and getClaims(). getClaims() verifies
  // the JWT and refreshes it when close to expiry, which keeps users signed in.
  const { data } = await supabase.auth.getClaims();
  const signedIn = Boolean(data?.claims?.sub);

  const redirectTo = (pathname: string, next?: string) => {
    const target = request.nextUrl.clone();
    target.pathname = pathname;
    target.search = next ? `?next=${encodeURIComponent(next)}` : "";
    const res = NextResponse.redirect(target);
    // Carry refreshed session cookies and no-cache headers onto the redirect.
    supabaseResponse.cookies.getAll().forEach((c) => res.cookies.set(c));
    for (const h of ["cache-control", "expires", "pragma"]) {
      const v = supabaseResponse.headers.get(h);
      if (v) res.headers.set(h, v);
    }
    return res;
  };

  if (isProtected && !signedIn) return redirectTo("/login", path + request.nextUrl.search);
  if (isGuestOnly && signedIn) return redirectTo("/dashboard");

  return supabaseResponse;
}

export const config = {
  matcher: [
    // Skip static files, images and metadata files.
    "/((?!_next/static|_next/image|favicon.ico|icon|apple-icon|opengraph-image|twitter-image|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|html|txt|xml)$).*)",
  ],
};
