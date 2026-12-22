export type StackGroup = {
  label: string;
  /** Shorter label for the résumé's narrow left column. Falls back to `label`. */
  resumeLabel?: string;
  description: string;
  items: string[];
  evidence: { label: string; href: string }[];
};

/** Technical capability, rendered on /stack and /resume and in the Person JSON-LD `knowsAbout`. */
export const stackGroups: StackGroup[] = [
  {
    label: "Core backend",
    resumeLabel: "Backend",
    description: "Primary production stack: PHP / Laravel. Additional production depth: Node.js / TypeScript, with NestJS on my own products, and Python for Odoo modules and small scraping scripts.",
    items: ["PHP", "Laravel", "CodeIgniter", "Node.js", "Express", "NestJS", "JavaScript", "TypeScript", "Python", "REST APIs", "GraphQL", "Laravel Horizon"],
    evidence: [
      { label: "Laravel and GraphQL services", href: "/work/leadplus" },
      { label: "Node and Express APIs", href: "/work/pepy" },
      { label: "CodeIgniter payment paths", href: "/work/funraisin" },
      { label: "Python modules on Odoo", href: "/work/es3-kula" },
      { label: "NestJS APIs on my own products", href: "/work/ootb-warehouse-sale" },
    ],
  },
  {
    label: "Data stores",
    resumeLabel: "Data",
    description: "Databases and search used behind production services.",
    items: ["MySQL", "PostgreSQL", "SQLite", "MongoDB", "Redis", "Elasticsearch", "Sequelize", "Prisma", "Drizzle"],
    evidence: [
      { label: "MySQL to Elasticsearch sync", href: "/work/pepy" },
      { label: "MongoDB canonical records", href: "/work/leadplus" },
      { label: "PostgreSQL inventory", href: "/work/stockraken" },
      { label: "Drizzle and Postgres locks", href: "/work/ootb-warehouse-sale" },
      { label: "SQLite as the source of truth", href: "/work/dome" },
    ],
  },
  {
    label: "Integration and architecture",
    resumeLabel: "Integration",
    description: "How services exchange data, and what keeps that correct when a provider does not cooperate.",
    items: ["Webhooks", "Data synchronization", "Data normalization", "Retries", "Idempotency", "Reconciliation", "CRM systems"],
    evidence: [
      { label: "Seven CRM providers", href: "/work/leadplus" },
      { label: "Marketplace stock reconciliation", href: "/work/stockraken" },
      { label: "Interwarehouse workflows", href: "/work/moladin-wms" },
    ],
  },
  {
    label: "Payments and third-party platforms",
    resumeLabel: "Platforms",
    description: "Payment providers and external systems integrated in production.",
    items: ["Stripe", "PayPal", "Midtrans", "Salesforce", "Odoo", "Firebase", "Trello API", "GitLab API"],
    evidence: [
      { label: "Matched-giving concurrency", href: "/work/funraisin" },
      { label: "Verified Midtrans payments", href: "/work/prasmuleli-cc" },
      { label: "Trello, GitLab, and Google OAuth", href: "/work/pepy" },
    ],
  },
  {
    label: "Cloud and deployment",
    resumeLabel: "Infrastructure",
    description: "I've provisioned AWS compute, maintained a Google Cloud server over SSH, configured Debian/Ubuntu, and deployed applications with Docker or a native PHP runtime. I've also set up GitLab Runner to build and deploy applications automatically after merges. On my own products, GitHub Actions runs lint, tests, and builds on every pull request, and each push deploys to my home server behind a Cloudflare Tunnel and a Caddy edge.",
    items: ["Docker", "AWS", "AWS Lambda", "AWS S3", "Cloudflare", "Cloudflare Workers", "Cloudflare R2", "Google Cloud Platform", "Linux", "GitLab CI/CD", "GitHub Actions", "Cloudflare Tunnel", "Caddy", "Turborepo"],
    evidence: [
      { label: "Direct-to-R2 uploads", href: "/work/leadplus" },
      { label: "One edge and deploys on push", href: "/work/dome" },
      { label: "AWS Lambda sign-in for SFTP uploads", href: "/work/leadplus" },
      { label: "Google Cloud server upkeep", href: "/work/prasmuleli-cc" },
    ],
  },
  {
    label: "Monitoring",
    resumeLabel: "Monitoring",
    description: "Tools used to investigate errors, releases, and production behavior.",
    items: ["Datadog", "Sentry", "New Relic"],
    evidence: [
      { label: "Datadog after release", href: "/work/leadplus" },
      { label: "Sentry and New Relic", href: "/work/pepy" },
      { label: "Production investigations", href: "/work/mychatlab" },
    ],
  },
  {
    label: "Testing and code quality",
    resumeLabel: "Testing",
    description: "Testing depends on what the codebase has. On Leadplus, PHPUnit tests were routine ticket work across adapters, GraphQL mutations, and sync and dedupe commands, with provider APIs mocked and the pipeline requiring tests and PHPStan to pass before merge. Funraisin runs on CodeIgniter 3 with no automated test suite, so there I verify changes by reproducing the issue on demo and bugfix branches and attaching before-and-after evidence to the ticket. My own products run Vitest, with fast-check property tests for every fixed bug and input rule; dome moved there from Jest. This site is checked by a Playwright smoke suite.",
    items: ["PHPUnit", "PHPStan", "Vitest", "Jest", "fast-check", "Playwright"],
    evidence: [
      { label: "PHPUnit suites and pipeline checks", href: "/work/leadplus" },
      { label: "Verification without a test suite", href: "/work/funraisin" },
      { label: "Allocation rules checked in 369,050 cases", href: "/work/ootb-warehouse-sale" },
    ],
  },
  {
    label: "Mobile and desktop",
    resumeLabel: "Mobile and desktop",
    description: "Client applications built against APIs I also worked on.",
    items: ["Dart", "Flutter", "Electron"],
    evidence: [
      { label: "Flutter staff client", href: "/work/e-pnbp-mobile" },
      { label: "Electron point of sale", href: "/work/stockraken" },
    ],
  },
  {
    label: "Frontend",
    resumeLabel: "Frontend",
    description: "Interfaces for client platforms and my own products, from template generations at Funraisin to the storefront and Discord-style community site I designed myself.",
    items: ["React", "Vue", "Next.js", "Blade", "jQuery", "Bootstrap", "Tailwind CSS"],
    evidence: [
      { label: "Four template generations", href: "/work/funraisin" },
      { label: "React student app", href: "/work/mychatlab" },
      { label: "Vue and Blade interfaces", href: "/work/prasmuleli-cc" },
      { label: "A redesigned storefront", href: "/work/ootb-warehouse-sale" },
      { label: "A Discord-style site", href: "/work/ortu-dev" },
    ],
  },
];

/** Every technology above, de-duplicated. Feeds `knowsAbout` in the Person JSON-LD. */
export const allTechnologies: string[] = Array.from(
  new Set(stackGroups.flatMap((group) => group.items)),
);

/**
 * What the Playwright smoke suite checks, shown on /stack. Each line must match
 * a test in test/smoke.e2e.test.ts; edit both together. The source link points
 * at the public copy (imrdwi/portfolio), so keep that copy in sync.
 */
export const siteChecks = {
  source: "https://github.com/imrdwi/portfolio/blob/main/test/smoke.e2e.test.ts",
  items: [
    "Every page renders its title, description, and canonical URL without a console error",
    "Every social preview image is a real 1200 by 630 PNG, checked from the file header",
    "The résumé PDF is A4 with no Type 3 fonts, which older ATS parsers misread",
    "Every page fits a 320px screen without horizontal scrolling",
    "The diagrams enlarge and scroll by keyboard, and the email address opens a mail draft from every page",
  ],
};

/** Fragment id of a group on /stack, e.g. "Core backend" to "core-backend". */
export function stackAnchor(label: string) {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** The /stack group that lists a technology, if any. */
export function stackGroupFor(item: string) {
  return stackGroups.find((group) => group.items.includes(item));
}
