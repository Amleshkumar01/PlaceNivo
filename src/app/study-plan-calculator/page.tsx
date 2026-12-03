import Link from "next/link";
import { buildMetadata, breadcrumbJsonLd, absoluteUrl } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { StudyPlanCalculator } from "@/components/StudyPlanCalculator";
import { Breadcrumbs, NextStep, PageHero } from "@/components/ui";

const PATH = "/study-plan-calculator";

export const metadata = buildMetadata({
  title: "Free Placement Study Plan Calculator for BTech | PlaceNivo",
  description:
    "Free placement study plan calculator: enter the days left and your daily study hours to get a split across DSA, aptitude, core CS and interview preparation.",
  path: PATH,
});

export default function StudyPlanPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Study Plan Calculator", path: PATH }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Placement Study Plan Calculator",
          url: absoluteUrl(PATH),
          applicationCategory: "EducationalApplication",
          operatingSystem: "Any",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        }}
      />
      <PageHero
        eyebrow="Study Plan"
        title="Placement Study Plan Calculator"
        intro="Enter how many days you have before placements and how many hours you can study each day. You get a split across DSA, aptitude, core CS and interview preparation."
      >
        <div className="mt-5">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Study Plan Calculator", href: PATH }]} />
        </div>
      </PageHero>
      <section className="section">
        <div className="container-page">
          <StudyPlanCalculator />
          <p className="mt-6 text-sm text-slate-600">
            Need week-by-week targets? Follow the{" "}
            <Link href="/roadmap" className="link">
              90-day roadmap
            </Link>
            . For the core CS share of your time, use the{" "}
            <Link href="/core-cs" className="link">
              Core CS notes
            </Link>
            .
          </p>
        </div>
      </section>
      <NextStep
        title="Plan done. Start today's first block"
        text="Open the DSA sheet and solve one easy problem, or do 20 aptitude questions."
        primary={{ href: "/dsa?difficulty=easy#sheet", label: "Easy DSA problems" }}
        secondary={{ href: "/aptitude", label: "Aptitude Practice" }}
      />
    </>
  );
}