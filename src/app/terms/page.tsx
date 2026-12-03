import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/data/site";
import { PageHero } from "@/components/ui";

export const metadata = buildMetadata({
  title: "Terms of Use: Free Placement Prep Website | PlaceNivo",
  description:
    "PlaceNivo terms of use: free study material for personal preparation, no job or placement guarantee, approximate package figures and links to official sources.",
  path: "/terms",
});

const updated = "3 December 2026";

const sections: { title: string; body: string[] }[] = [
  {
    title: "Using PlaceNivo",
    body: [
      "PlaceNivo is a free placement preparation website. You can use the notes, practice questions and tools for your own preparation without an account.",
      "Please don't copy large parts of the site to republish or sell them.",
    ],
  },
  {
    title: "No placement or job guarantee",
    body: [
      "PlaceNivo is not a recruitment agency and is not affiliated with any company. We do not offer jobs, referrals or interview slots, and we never charge fees for them.",
      "Using this site does not guarantee any placement, job, salary or test result.",
    ],
  },
  {
    title: "Accuracy of information",
    body: [
      "Company test patterns, eligibility and rounds change between seasons. We write them from public information and past seasons, but always check the official notification before you apply.",
      "Package figures are approximate ranges for awareness only. The final offer is whatever the company's official letter says.",
      "An ATS score from our checker is a guide to common problems, not the score any company's software will give.",
    ],
  },
  {
    title: "Third-party links and trademarks",
    body: [
      "We link to official career portals and practice sites. We are not responsible for their content.",
      "Company names and logos are trademarks of their owners and are used only to identify the company a guide is about.",
    ],
  },
  {
    title: "Reporting mistakes",
    body: ["If you find an error, email us with the page link. We fix confirmed mistakes as soon as we can."],
  },
  {
    title: "Changes",
    body: ["We may update these terms. The date at the top shows the latest version."],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Use" intro={`The rules for using PlaceNivo. Last updated: ${updated}.`} />
      <section className="section">
        <div className="container-page max-w-3xl space-y-8">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="h3">{s.title}</h2>
              {s.body.map((p) => (
                <p key={p} className="prose-body mt-2">
                  {p}
                </p>
              ))}
            </div>
          ))}
          <p className="prose-body">
            Contact:{" "}
            <a href={`mailto:${site.email}`} className="link">
              {site.email}
            </a>
            . Read the{" "}
            <Link href="/privacy" className="link">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}