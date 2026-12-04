import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { absoluteUrl, breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { dsaProblems } from "@/data/dsa";
import { dsaSolutions } from "@/data/dsaSolutions";
import { JsonLd } from "@/components/JsonLd";
import { Icon } from "@/components/Icon";
import { Breadcrumbs, DifficultyBadge, NextStep } from "@/components/ui";
import { CodeTabs } from "@/components/CodeTabs";
import { getJudgeProblem, judgeProblems } from "@/data/dsaJudge";
import { CodeRunner } from "@/components/judge/CodeRunner";

export function generateStaticParams() {
  const ids = new Set([...Object.keys(dsaSolutions), ...judgeProblems.map((p) => p.id)]);
  return [...ids].map((id) => ({ id }));
}

function load(id: string) {
  const problem = dsaProblems.find((p) => p.id === id);
  if (!problem) return null;
  const solution = dsaSolutions[id] ?? null;
  const judge = getJudgeProblem(id) ?? null;
  // A page needs either a written solution or an interactive judge (or both).
  if (!solution && !judge) return null;
  return { problem, solution, judge };
}

function seoTitle(name: string) {
  const options = [
    `${name} Solution in Python and Java | PlaceNivo`,
    `${name}: Approach, Code and Complexity | PlaceNivo`,
    `${name} Solution: Approach and Code | PlaceNivo`,
    `${name}: Approach and Code | PlaceNivo`,
    `${name} Solution | PlaceNivo`,
  ];
  return options.find((t) => t.length >= 50 && t.length <= 60) ?? options.find((t) => t.length <= 60) ?? options[options.length - 1];
}

function seoDescription(name: string, pattern: string) {
  const options = [
    `${name} solution explained for placements: the ${pattern.toLowerCase()} approach step by step, time and space complexity, edge cases, and code in Python and Java.`,
    `${name} solution explained: the ${pattern.toLowerCase()} approach step by step, time and space complexity, edge cases, and code in Python and Java.`,
    `${name} solution: ${pattern.toLowerCase()} approach, complexity, edge cases and code in Python and Java.`,
  ];
  return options.find((d) => d.length >= 140 && d.length <= 160) ?? options.find((d) => d.length <= 160) ?? options[2];
}

export async function generateMetadata({ params }: PageProps<"/dsa/[id]">): Promise<Metadata> {
  const { id } = await params;
  const data = load(id);
  if (!data) return {};
  return buildMetadata({
    title: seoTitle(data.problem.name),
    description: seoDescription(data.problem.name, data.problem.pattern),
    path: `/dsa/${id}`,
  });
}

export default async function DsaSolutionPage({ params }: PageProps<"/dsa/[id]">) {
  const { id } = await params;
  const data = load(id);
  if (!data) notFound();
  const { problem, solution, judge } = data;
  const path = `/dsa/${id}`;
  const intro = solution?.statement ?? judge?.prompt ?? problem.why;
  const samePattern = dsaProblems.filter((p) => p.pattern === problem.pattern && p.id !== problem.id);
  const otherSolved = dsaProblems.filter((p) => p.id !== problem.id && dsaSolutions[p.id]);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "DSA Sheet", path: "/dsa" },
          { name: problem.name, path },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: `${problem.name} solution`,
          description: intro,
          url: absoluteUrl(path),
          learningResourceType: "Worked solution",
          inLanguage: "en-IN",
          isAccessibleForFree: true,
          about: [{ "@type": "Thing", name: problem.pattern }],
        }}
      />

      <section className="bg-hero relative overflow-hidden border-b border-slate-200/70">
        <div className="container-page relative py-10 sm:py-14">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "DSA Sheet", href: "/dsa" },
              { name: problem.name, href: path },
            ]}
          />
          <p className="mt-6 flex flex-wrap items-center gap-2 text-sm font-semibold text-brand-600">
            {problem.pattern} <DifficultyBadge level={problem.difficulty} />
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-brand-900 sm:text-5xl">{`${problem.name}: Solution and Approach`}</h1>
          <p className="lead mt-4 max-w-3xl">{intro}</p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            {judge && (
              <a href="#solve" className="btn btn-primary">
                Solve it here <Icon name="code" className="h-4 w-4" />
              </a>
            )}
            <Link href={`/dsa?pattern=${encodeURIComponent(problem.pattern)}#sheet`} className={judge ? "btn btn-secondary" : "btn btn-primary"}>
              More {problem.pattern} problems
            </Link>
          </div>
          {problem.companies.length > 0 && (
            <p className="mt-4 text-xs text-slate-500">Similar questions reported in: {problem.companies.join(", ")}</p>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container-page grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div className="min-w-0 space-y-6">
            {judge && (
              <div className="card">
                <div className="flex items-center gap-2">
                  <span className="icon-tile h-9 w-9 bg-brand-600"><Icon name="code" className="h-4 w-4" /></span>
                  <h2 className="h3">Solve it here</h2>
                </div>
                <p className="mt-2 text-sm text-slate-700">{judge.prompt}</p>
                <dl className="mt-3 grid gap-1 text-sm text-slate-600">
                  <div><dt className="inline font-semibold text-slate-700">Input: </dt><dd className="inline">{judge.inputFormat}</dd></div>
                  <div><dt className="inline font-semibold text-slate-700">Output: </dt><dd className="inline">{judge.outputFormat}</dd></div>
                </dl>
                <p className="mt-2 text-xs text-slate-500">
                  Write the function, run the examples, then submit. Pass every test to mark it solved and keep your streak.
                </p>
                <div className="mt-4">
                  <CodeRunner problem={judge} problemName={problem.name} />
                </div>
              </div>
            )}
            {solution && (
            <>
            <div className="card">
              <h2 className="h3">Example</h2>
              <dl className="mt-3 grid gap-2 font-mono text-sm">
                <div className="flex flex-wrap gap-2">
                  <dt className="font-semibold text-slate-500">Input:</dt>
                  <dd className="min-w-0 break-words text-brand-900">{solution.example.input}</dd>
                </div>
                <div className="flex flex-wrap gap-2">
                  <dt className="font-semibold text-slate-500">Output:</dt>
                  <dd className="min-w-0 break-words text-brand-900">{solution.example.output}</dd>
                </div>
              </dl>
            </div>

            <div className="card">
              <h2 className="h3">Brute force first</h2>
              <p className="mt-2 text-sm text-slate-700">{solution.bruteForce}</p>
              <h2 className="h3 mt-6">The better idea</h2>
              <p className="mt-2 text-sm text-slate-700">{solution.idea}</p>
              <h2 className="h3 mt-6">Steps</h2>
              <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm text-slate-700">
                {solution.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </div>

            <div className="min-w-0">
              <h2 className="h3">Code</h2>
              <div className="mt-3">
                <CodeTabs
                  tabs={[
                    { label: "Python", code: solution.python },
                    { label: "Java", code: solution.java },
                    ...(solution.cpp ? [{ label: "C++", code: solution.cpp }] : []),
                  ]}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="card">
                <h2 className="h3">Complexity</h2>
                <p className="mt-2 text-sm text-slate-700">
                  <strong className="text-brand-900">Time:</strong> {solution.time}
                </p>
                <p className="mt-1 text-sm text-slate-700">
                  <strong className="text-brand-900">Space:</strong> {solution.space}
                </p>
              </div>
              <div className="card">
                <h2 className="h3">Edge cases to test</h2>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
                  {solution.edgeCases.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </div>
            </div>

            {solution.followUp && (
              <p className="rounded-2xl bg-accent-50 px-4 py-3 text-sm text-slate-800 ring-1 ring-accent-100">
                <strong>Interview follow-up: </strong>
                {solution.followUp}
              </p>
            )}
            </>
            )}
            {!solution && judge && (
              <div className="card">
                <h2 className="h3">Learn the approach</h2>
                <p className="mt-2 text-sm text-slate-700">
                  This problem belongs to the <strong>{problem.pattern}</strong> pattern: {problem.why} Read the{" "}
                  <Link href={`/dsa?pattern=${encodeURIComponent(problem.pattern)}#sheet`} className="link">pattern idea</Link>, then
                  solve it above. A full written walkthrough for this one is coming soon.
                </p>
              </div>
            )}
          </div>

          <aside className="min-w-0 space-y-4" aria-label="More problems">
            <div className="card p-4 sm:p-5">
              <h2 className="h3">How to use this page</h2>
              <p className="mt-2 text-sm text-slate-600">
                Try the problem for 20 minutes before reading the solution. Then close this page and write the code again
                from memory.
              </p>
            </div>
            {samePattern.length > 0 && (
              <div className="card p-4 sm:p-5">
                <h2 className="h3">Same pattern</h2>
                <ul className="mt-2 space-y-1 text-sm">
                  {samePattern.map((p) => (
                    <li key={p.id}>
                      {dsaSolutions[p.id] ? (
                        <Link href={`/dsa/${p.id}`} className="link">
                          {p.name}
                        </Link>
                      ) : (
                        <span className="text-slate-600">{p.name}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card p-4 sm:p-5">
              <h2 className="h3">More solutions</h2>
              <ul className="mt-2 space-y-1 text-sm">
                {otherSolved.map((p) => (
                  <li key={p.id}>
                    <Link href={`/dsa/${p.id}`} className="link">
                      {p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <NextStep
        title="Solved it? Pick the next problem"
        text="Do one more problem from the same pattern today, so the idea sticks."
        primary={{ href: `/dsa?pattern=${encodeURIComponent(problem.pattern)}#sheet`, label: `${problem.pattern} problems` }}
        secondary={{ href: "/dsa", label: "Full DSA sheet" }}
      />
    </>
  );
}
