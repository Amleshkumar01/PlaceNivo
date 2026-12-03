import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/data/site";
import { PageHero } from "@/components/ui";

export const metadata = buildMetadata({
  title: "Privacy Policy: Optional Account, Minimal Data | PlaceNivo",
  description:
    "PlaceNivo privacy policy: every tool works without an account. An optional free account stores only your email, name and practice progress. Resume and ATS checks stay in your browser.",
  path: "/privacy",
});

const updated = "3 December 2026";

const sections: { title: string; body: string[] }[] = [
  {
    title: "The short version",
    body: [
      "Every tool on PlaceNivo works without an account. Signing up is optional.",
      "If you create an account, we store only what is needed to run it: your email, your name, and your practice progress. We do not sell, rent or share this data.",
    ],
  },
  {
    title: "Optional account and practice streak",
    body: [
      "Accounts are handled by Supabase (our authentication and database provider). If you sign in with Google or GitHub, we receive your name, email and profile picture from that service, never your password.",
      "When you are logged in, we save which DSA problems you marked as solved, and the date and score when you finish an aptitude set or a mock interview. This powers your streak and activity calendar. Your answers themselves are not saved.",
      "Login uses essential cookies to keep you signed in. They are not used for advertising or tracking.",
      `To delete your account and all its data, email ${site.email} from the address you signed up with.`,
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
      "Aptitude practice, the DSA sheet filters, the mock interview timer and the study plan calculator all run in your browser. Answers, ratings and filters are not sent to us. If you are logged in, only the progress described above is saved.",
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