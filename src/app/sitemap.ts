import type { MetadataRoute } from "next";
import { companies } from "@/data/companies";
import { judgeIds } from "@/data/judgeIds";
import { aptitudeCategories, categoryPath, topicPath } from "@/data/aptitudePractice";
import { absoluteUrl } from "@/lib/seo";

const lastModified = new Date("2026-12-04");

const staticRoutes: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/dsa", priority: 0.9 },
  { path: "/aptitude", priority: 0.9 },
  { path: "/resume", priority: 0.8 },
  { path: "/ats-resume-checker", priority: 0.8 },
  { path: "/mock-interview", priority: 0.8 },
  { path: "/companies", priority: 0.8 },
  { path: "/roadmap", priority: 0.8 },
  { path: "/jobs", priority: 0.7 },
  { path: "/tcs-nqt-preparation", priority: 0.8 },
  { path: "/core-cs", priority: 0.8 },
  { path: "/study-plan-calculator", priority: 0.6 },
  { path: "/faq", priority: 0.6 },
  { path: "/about", priority: 0.4 },
  { path: "/contact", priority: 0.3 },
  { path: "/privacy", priority: 0.2 },
  { path: "/terms", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticRoutes.map((r) => ({
      url: absoluteUrl(r.path),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: r.priority,
    })),
    ...companies.map((c) => ({
      url: absoluteUrl(`/companies/${c.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...judgeIds.map((id) => ({
      url: absoluteUrl(`/dsa/${id}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...aptitudeCategories.flatMap((c) => [
      {
        url: absoluteUrl(categoryPath(c.slug)),
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      },
      ...c.topics.map((t) => ({
        url: absoluteUrl(topicPath(c.slug, t.slug)),
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    ]),
  ];
}
