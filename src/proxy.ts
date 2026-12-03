import { NextResponse, type NextRequest } from "next/server";
import { companies } from "@/data/companies";
import { solvedIds } from "@/data/dsaSolutions";

const knownCompanies = new Set(companies.map((c) => c.slug));

/**
 * Unknown company slugs and unknown DSA solution ids must return a real HTTP 404
 * (not a soft 404), so search engines never index /companies/<typo> or /dsa/<typo>.
 */
export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  const id = slug?.toLowerCase();
  const known = section === "companies" ? knownCompanies : solvedIds;
  if (id && !known.has(id)) {
    return NextResponse.rewrite(new URL("/__page-not-found", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/companies/:slug", "/dsa/:slug"],
};
