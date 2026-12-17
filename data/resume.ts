// The résumé comes in three versions from one page component. /resume is the broad one the site links to; the backend
// and full-stack versions are unlisted pages printed to their own PDFs, so an application can send the one that matches
// the job ad. They differ only in title, summary, the order of skill groups, and how own products are described.
import { pageCopy } from "@/data/page-copy";
import { profile } from "@/data/profile";

export type ResumeVariant = "general" | "backend" | "full-stack";

export type ResumeVersion = {
  title: string;
  summary: string;
  /** Meta and share-preview description. */
  meta: string;
  /** Skill group labels moved to the top, in this order; the rest keep the order in data/stack.ts. */
  leadingSkills: string[];
  /** Served from public/, written by `npm run resume:pdf`. */
  pdf: string;
  downloadName: string;
};

export const resumeVersions: Record<ResumeVariant, ResumeVersion> = {
  general: {
    title: profile.title,
    summary: profile.summary,
    meta: pageCopy.resume.meta,
    leadingSkills: [],
    pdf: "/resume.pdf",
    downloadName: "Rizki-Kurniawan-Resume.pdf",
  },
  backend: {
    title: "Senior Backend Engineer",
    summary:
      "Senior Backend Engineer with 7+ years building reliable APIs, payment workflows, third-party integrations, and data synchronization, in PHP and Laravel and in Node.js and TypeScript. I work well in mature codebases, where a change has to keep existing behavior and hold up under concurrent requests. Working remotely with teams in Australia and New Zealand since 2021.",
    meta: "Senior Backend Engineer resume: 7+ years of APIs, payment workflows, integrations, and data synchronization in PHP, Laravel, Node.js, and TypeScript.",
    leadingSkills: [],
    pdf: "/resume-backend.pdf",
    downloadName: "Rizki-Kurniawan-Resume-Backend.pdf",
  },
  "full-stack": {
    title: "Senior Full-stack Engineer",
    summary:
      "Senior Full-stack Engineer with 7+ years shipping production systems end to end: APIs, payment workflows, and integrations in PHP and Laravel and in Node.js and TypeScript, and the interfaces on top of them in React, Next.js, and Tailwind CSS. Working remotely with teams in Australia and New Zealand since 2021.",
    meta: "Senior Full-stack Engineer resume: 7+ years of APIs, payment workflows, and integrations, and the React and Next.js interfaces on top of them.",
    leadingSkills: ["Core backend", "Frontend"],
    pdf: "/resume-full-stack.pdf",
    downloadName: "Rizki-Kurniawan-Resume-Full-stack.pdf",
  },
};

export const unlistedResumeVariants = ["backend", "full-stack"] as const;

