import Link from "next/link";
import { buildMetadata, breadcrumbJsonLd, absoluteUrl } from "@/lib/seo";
import { coreSubjects } from "@/data/coreCs";
import { vivaSubjects } from "@/data/interview";
import { JsonLd } from "@/components/JsonLd";
import { Icon } from "@/components/Icon";
import { Breadcrumbs, NextStep, Note, PageHero, SectionHeading } from "@/components/ui";

const PATH = "/core-cs";

export const metadata = buildMetadata({
  title: "Core CS Notes: OOPs, DBMS, OS, CN for Placements | PlaceNivo",
  description:
    "Short core CS notes for placements: OOPs pillars, DBMS keys, joins and normalisation, OS processes and deadlock, and CN basics, with viva questions to practise.",
  path: PATH,
});

export default function CoreCsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Core CS Notes", path: PATH }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: "Core CS notes for placements: OOPs, DBMS, OS and Computer Networks",
          url: absoluteUrl(PATH),
          learningResourceType: "Revision notes",
          educationalLevel: "Undergraduate",
          inLanguage: "en-IN",
          isAccessibleForFree: true,
          about: coreSubjects.map((s) => ({ "@type": "Thing", name: s.name })),
        }}
      />
      <PageHero
        eyebrow="Core CS"
        title="Core CS Notes for Placements: OOPs, DBMS, OS and CN"
        intro="The 90-day roadmap gives about a fifth of your time to core CS. These are short revision notes on what interviewers and MCQ rounds actually ask. Read one topic a day, then answer its viva questions out loud."
      >
        <div className="mt-5">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Core CS Notes", href: PATH }]} />
        </div>
        <nav aria-label="Subjects on this page" className="mt-6 flex flex-wrap gap-2 text-sm">
          {coreSubjects.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="chip">
              {s.short}
            </a>
          ))}
        </nav>
      </PageHero>

      {coreSubjects.map((s, i) => {
        const viva = vivaSubjects.find((v) => v.id === s.id);
        return (
          <section key={s.id} className={`section ${i % 2 === 1 ? "bg-slate-50/70" : ""}`} aria-labelledby={s.id}>
            <div className="container-page">
              <SectionHeading id={s.id} title={s.name} intro={s.why} />
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {s.notes.map((n) => (
                  <article key={n.title} className="card min-w-0">
                    <h3 className="h3">{n.title}</h3>
                    <ul className="mt-3 space-y-2 text-sm text-slate-700">
                      {n.points.map((p) => (
                        <li key={p} className="flex gap-2">
                          <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                          <span className="min-w-0">{p}</span>
                        </li>
                      ))}
                    </ul>
                    {n.example && (
                      <pre className="mt-4 overflow-x-auto rounded-xl bg-brand-900 p-3 text-xs leading-relaxed text-brand-50">
                        <code>{n.example}</code>
                      </pre>
                    )}
                  </article>
                ))}
              </div>
              {viva && (
                <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-brand-100 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-slate-700">
                    <strong className="text-brand-900">Test yourself:</strong> {viva.questions.length} most-asked {s.short} viva questions with hints.
                  </p>
                  <Link href={`/mock-interview#${s.id}`} className="btn btn-secondary shrink-0 text-sm">
                    Practise {s.short} viva <Icon name="arrow" className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>
          </section>
        );
      })}

      <section className="section" aria-labelledby="how-to-revise">
        <div className="container-page">
          <SectionHeading id="how-to-revise" title="How to revise core CS without wasting time" />
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              { t: "One topic a day", d: "Read one note card, then explain it out loud in 1 minute as if the interviewer asked it." },
              { t: "Write the SQL", d: "Type every query on this page into an online SQL editor. Reading a query is not the same as writing it." },
              { t: "Link it to your project", d: "Interviewers love 'Where did you use this?' Find one OOPs, DBMS or networking idea in your own project." },
            ].map((x) => (
              <li key={x.t} className="card">
                <h3 className="h3">{x.t}</h3>
                <p className="mt-2 text-sm text-slate-600">{x.d}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Note>
              These notes cover the common fresher-level questions. If a company lists a specific subject in its pattern,
              check that company&apos;s guide on the{" "}
              <Link href="/companies" className="link">
                company-wise preparation
              </Link>{" "}
              page.
            </Note>
          </div>
        </div>
      </section>

      <NextStep
        title="Now practise it in a timed mock"
        text="Pick the technical set in the mock interview, answer out loud and rate yourself."
        primary={{ href: "/mock-interview#mock", label: "Start a mock interview" }}
        secondary={{ href: "/roadmap", label: "90-Day Roadmap" }}
      />
    </>
  );
}
