# PlaceNivo

> **Your Career. Your Next Level.**
>
> Free placement preparation for BTech CSE students — DSA, Aptitude, Resume, Interview, and Company Guides.

🌐 **Live site:** [https://placenivo.in](https://placenivo.in)

[![Live Site](https://img.shields.io/website?url=https%3A%2F%2Fplacenivo.in&label=Live%20Site&up_message=online&down_message=offline)](https://placenivo.in)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?logo=vercel&logoColor=white)](https://placenivo.in)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![GitHub Stars](https://img.shields.io/github/stars/Amleshkumar01/PlaceNivo?style=flat-square)](https://github.com/Amleshkumar01/PlaceNivo/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/Amleshkumar01/PlaceNivo?style=flat-square)](https://github.com/Amleshkumar01/PlaceNivo/network/members)
[![Last Commit](https://img.shields.io/github/last-commit/Amleshkumar01/PlaceNivo?style=flat-square)](https://github.com/Amleshkumar01/PlaceNivo/commits/main)
[![Open Issues](https://img.shields.io/github/issues/Amleshkumar01/PlaceNivo?style=flat-square)](https://github.com/Amleshkumar01/PlaceNivo/issues)
[![License: MIT](https://img.shields.io/github/license/Amleshkumar01/PlaceNivo?style=flat-square)](LICENSE)

## About

**PlaceNivo** is a free placement preparation website for BTech CSE students. It brings everything needed for campus placements into one place — Data Structures & Algorithms, aptitude, resume building, interview preparation, and company-specific guides — so students can prepare in a structured way instead of jumping between scattered resources.

The site is built with Next.js and TypeScript, and it is deployed on Vercel at [placenivo.in](https://placenivo.in).

## Features

- **DSA Sheet** — 43 problems across 11 patterns, with search and filters by pattern, difficulty, and company, plus an in-browser code editor. [placenivo.in/dsa](https://placenivo.in/dsa)
- **Aptitude** — 34 topics across Quant, Logical, and Verbal sections, with weightage, shortcuts, and solved practice questions. [placenivo.in/aptitude](https://placenivo.in/aptitude)
- **Resume Builder + ATS Checker** — Build a resume and check it against a 10-point ATS checklist with a live score, a bullet-point formula, and common mistakes to avoid. [placenivo.in/resume](https://placenivo.in/resume)
- **Interview Prep + Mock Interview** — HR frameworks, OOPs / DBMS / OS / CN viva questions, project deep-dives, and self-practice. [placenivo.in/mock-interview](https://placenivo.in/mock-interview)
- **Company Guides** — Placement process, rounds, and preparation guides for TCS, Infosys, Wipro, Accenture, Capgemini, Cognizant, and Amazon. [placenivo.in/companies](https://placenivo.in/companies)
- **90-Day Roadmap + Study Plan Calculator** — A week-by-week 90-day plan with daily targets, plus a calculator that builds a study plan around the time you have. [placenivo.in/roadmap](https://placenivo.in/roadmap)
- **Dashboard with Streaks** — Track your preparation progress and keep your practice streak going.
- **Jobs** — Links to official career portals, an off-campus plan, and fake-offer warning signs. [placenivo.in/jobs](https://placenivo.in/jobs)

## Tech Stack

| Technology | Version | Purpose |
| --- | --- | --- |
| [Next.js](https://nextjs.org) | 16 | App Router framework |
| [React](https://react.dev) | 19 | UI |
| [TypeScript](https://www.typescriptlang.org) | 5 | Type-safe code |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Styling |
| [Supabase](https://supabase.com) | 2 | Authentication and synced progress / streaks |
| [Vercel](https://vercel.com) | — | Hosting and deployment |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) 18 or later
- npm (comes with Node.js)

### Run locally

```bash
git clone https://github.com/Amleshkumar01/PlaceNivo.git
cd PlaceNivo
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production build

```bash
npm run build
npm start
```

## Project Structure

```text
PlaceNivo/
├── src/
│   ├── app/        # Next.js App Router pages and routes
│   └── data/       # All site content as TypeScript files (dsa.ts, aptitude.ts, ...)
├── public/         # Static assets
├── scripts/        # SEO check script (npm run check:seo)
├── supabase/       # Supabase configuration
├── next.config.ts
└── package.json
```

All site content lives in `src/data/*.ts`, separate from the page code — to add a problem, topic, or guide, edit the relevant data file.

## Contributing

Contributions are welcome! To contribute:

1. Fork the repository.
2. Create a branch for your change.
3. Make your change (for new content, edit the relevant file in `src/data/` and follow the existing format).
4. Open a pull request with a short description of what you changed and why.

Found a mistake in a problem, question, or guide? Please open an [issue](https://github.com/Amleshkumar01/PlaceNivo/issues) — corrections are just as valuable as new content.

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

**Live:** [placenivo.in](https://placenivo.in) · ⭐ If PlaceNivo helps you prepare, consider starring the repo so other students can find it.
