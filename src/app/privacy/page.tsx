import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/data/site";
import { PageHero } from "@/components/ui";

export const metadata = buildMetadata({
  title: "Privacy Policy: No Sign-up, No Data Collected | PlaceNivo",
  description:
    "PlaceNivo privacy policy: no sign-up and no personal data collected. Your resume and ATS checks stay in your browser, and you can clear them at any time.",
  path: "/privacy",
});

const updated = "3 December 2026";

const sections: { title: string; body: string[] }[] = [
  {
    title: "The short version",
    body: [
      "PlaceNivo has no accounts, no sign-up and no login. We do not ask for your name, email or phone number to use any tool.",
      "We do not sell, rent or share personal data, because we do not collect it.",
    ],
  },
  {
    title: "Resume builder and ATS checker",
    body: [
      "The resume builder saves your draft in your own browser (localStorage) so it is still there when you come back. It never leaves your device and we cannot see it.",
      "The ATS resume checker reads pasted text or an uploaded PDF inside your browser. The file is not uploaded to any server.",
      "To delete your saved resume, use the clear option in the builder or clear this site's data in your browser settings.",
    ],
  },
  {
    title: "Practice tools",
    body: [
      "Aptitude practice, the DSA sheet filters, the mock interview timer and the study plan calculator all run in your browser. Answers, ratings and filters are not sent to us.",
    ],
  },
  {
    title: "Hosting and server logs",
    body: [
      "The site is hosted on Vercel. Like any web host, Vercel may process technical data such as IP address, browser type and the pages requested, to deliver the site and protect it from abuse. See Vercel's own privacy policy for details.",
      "We do not use advertising trackers or third-party analytics cookies.",
    ],
  },
  {
    title: "Links to other websites",
    body: [
      "We link to official company career pages, LeetCode and other sites. Their privacy policies apply once you leave PlaceNivo.",
    ],
  },
  {
    title: "Email",
    body: [
      "If you email us, we use your email address only to reply to you. We do not add you to any mailing list.",
    ],
  },
  {
    title: "Changes",
    body: ["If this policy changes, we will update this page and the date at the top."],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" intro={`How PlaceNivo handles your data. Last updated: ${updated}.`} />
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
            Questions about privacy? Email{" "}
            <a href={`mailto:${site.email}`} className="link">
              {site.email}
            </a>
            . See also the{" "}
            <Link href="/terms" className="link">
              Terms of Use
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}