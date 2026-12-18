export type Assignment = {
  name: string;
  /** Short label for the homepage strip, where the full name is too long. */
  shortName?: string;
  period: string;
  functionalScope: string;
  summary: string;
  slug?: string;
  /** One line for the résumé, used on own products only; `backend` replaces it on the backend version. Name the stack. */
  resume?: { note: string; backend: string };
};

export type Experience = {
  organization: string;
  period: string;
  relationship: "Employment" | "Freelance" | "Venture";
  functionalScope: string;
  summary: string;
  /** A public from-scratch rebuild of this work. Not the client's code. */
  rebuild?: { label: string; href: string };
  assignments?: Assignment[];
};

export const experiences: Experience[] = [
  {
    organization: "SoftwareSeni",
    period: "Aug 2021 - Present",
    relationship: "Employment",
    functionalScope: "Software Engineer",
    summary:
      "Five client assignments in one continuing role: Funraisin, Leadplus, Moladin, Pepy, and MyChatLab.",
    assignments: [
      {
        name: "Funraisin",
        period: "Jun 2025 - Present",
        functionalScope: "Full-stack Engineer",
        summary:
          "Protected the matched-giving and raffle payment paths with MySQL named locks and an atomic claim on the raffle sale record; in a replay of 21 concurrent webhook requests, raffle sale records went from 21 to 1. Planned Designated Giving and built most of its first version, wrote the progress share image renderer, delivered 6 of the 8 Third Party Event Management tickets, did code review for the pod, and was named Legend of the Month by the Funraisin team for November 2025.",
        slug: "funraisin",
      },
      {
        name: "Leadplus",
        period: "Oct 2022 - May 2025",
        functionalScope: "Backend Engineer",
        summary:
          "Led solution planning for Realty+ and the Attachment Service, and worked across the Accounts, Attachment, Events, and Realty microservices on provider-specific throttling, webhook recovery, identity resolution, direct-to-R2 uploads, and PHPUnit tests. Helped plan the Laravel 8 to 10 and PHP 7.4 to 8.1 upgrades and carried out the Realty+ upgrade.",
        slug: "leadplus",
      },
      {
        name: "Moladin Warehouse Management",
        shortName: "Moladin",
        period: "Aug 2022 - Sep 2022",
        functionalScope: "Backend Engineer",
        summary:
          "Added separate response and arrival deadlines to the interwarehouse flow, with scheduled cancellation, audit history, warehouse-scoped authorization, and mobile capability flags.",
        slug: "moladin-wms",
      },
      {
        name: "Pepy",
        period: "Mar 2022 - Aug 2022",
        functionalScope: "Backend Engineer",
        summary:
          "Built the Trello integration, from connecting and choosing boards to recovering when a user revokes access in Trello, and GitLab's project and board settings. Extended the MySQL-to-Elasticsearch sync and reindexed users after production search showed active staff as Registered.",
        slug: "pepy",
      },
      {
        name: "MyChatLab",
        period: "Aug 2021 - Feb 2022",
        functionalScope: "Full-stack Engineer",
        summary:
          "Owned subscription state across Stripe, Midtrans, and WooCommerce. Traced a two-to-four-minute production operation to cross-region database latency amplified by query count.",
        slug: "mychatlab",
      },
    ],
  },
  {
    organization: "ortu.dev",
    period: "Apr 2024 - Present",
    relationship: "Venture",
    functionalScope: "Owner and engineer",
    summary:
      "My own studio, alongside SoftwareSeni: products I design, build, and run on a home server, each deployed by dome.",
    assignments: [
      {
        name: "OOTB Warehouse Sale Storefront",
        shortName: "OOTB",
        period: "Oct 2025 - Present",
        functionalScope: "Full-stack Engineer",
        summary:
          "Pre-order storefront for a yearly warehouse book sale: a Next.js storefront and a NestJS and Postgres API that allocates scarce copies first come, first served under per-book locks, with its allocation rules checked in 369,050 cases.",
        slug: "ootb-warehouse-sale",
        resume: {
          note: "Next.js storefront and NestJS API for a yearly book sale; first-come allocation rules checked in 369,050 cases.",
          backend: "NestJS and Postgres pre-order API; first-come allocation under per-book locks, checked in 369,050 cases.",
        },
      },
      {
        name: "dome",
        period: "Apr 2024 - Present",
        functionalScope: "Full-stack Engineer",
        summary:
          "Self-hosted deploy platform with a NestJS API and a Next.js dashboard: one edge for every site, deploys on push, and member apps sandboxed and firewalled off the home network.",
        slug: "dome",
        resume: {
          note: "Self-hosted deploy platform with a NestJS API and Next.js dashboard: sandboxed apps, deploys on push.",
          backend: "Self-hosted deploy platform with a NestJS API: deploys on push, member apps sandboxed off the LAN.",
        },
      },
      {
        name: "ortu.dev",
        period: "Jan 2025 - Present",
        functionalScope: "Full-stack Engineer",
        summary:
          "Discord-style studio site in Next.js over a live mirror of a Discord server, with member presence pushed to open pages over Server-Sent Events.",
        slug: "ortu-dev",
        resume: {
          note: "Discord-style studio site in Next.js over a live Discord mirror, with presence pushed over Server-Sent Events.",
          backend: "A TypeScript bot mirrors a live Discord server into SQLite and pushes presence over Server-Sent Events.",
        },
      },
    ],
  },
  {
    organization: "Prasetiya Mulya University",
    period: "May 2022 - Jan 2024",
    relationship: "Freelance",
    functionalScope: "Full-stack Engineer",
    summary:
      "Concurrent freelance work alongside SoftwareSeni employment. Moved the public site from Vue to Laravel-rendered pages, connected verified Midtrans payments to enrollment and invoicing, provisioned accounts into CoursePlayer, and added the institution's SSO to all three applications in October 2023.",
  },
  {
    organization: "UPS maintenance reporting (private client)",
    period: "Aug 2021 - Sep 2021",
    relationship: "Freelance",
    functionalScope: "Full-stack Engineer",
    summary:
      "Short freelance build at the start of my SoftwareSeni role. Rewrote a UPS maintenance reporting system in Laravel, with quarterly reports per branch, editable reports, an LDAP name lookup, and live status read from each UPS's web interface over the client's network.",
    rebuild: { label: "github.com/imrdwi/ups-monitor", href: "https://github.com/imrdwi/ups-monitor" },
  },
  {
    organization: "Java Multi Mandiri",
    period: "Jul 2019 - Jul 2021",
    relationship: "Employment",
    functionalScope: "Software Engineer",
    summary:
      "Built Shopee marketplace workflows alongside invoice and payment features, and contributed across the ERP, CRM, reporting, order, and permission workflows and the move to Odoo.",
    assignments: [
      {
        name: "Stockraken",
        period: "Jul 2019 - Jul 2021",
        functionalScope: "Backend Engineer",
        summary: "Isolated partial Shopee provider failures and built marketplace stock mapping, inline synchronization, and inventory reconciliation around one stock model.",
        slug: "stockraken",
      },
      {
        name: "ES3-KULA",
        period: "Jul 2019 - Jul 2021",
        functionalScope: "Full-stack Engineer",
        summary: "Built invoice and partial-payment handling, internal sales orders, and multi-assignee IT issue workflows, then wrote the Python Odoo modules that moved the system onto Odoo, which staff used in production. Also contributed to delivery, reporting, and permission-aware interfaces.",
        slug: "es3-kula",
      },
    ],
  },
  {
    organization: "PT Ciberindo Makmur Sejahtera",
    period: "Dec 2019 - Jan 2020",
    relationship: "Freelance",
    functionalScope: "Backend Engineer",
    summary:
      "Concurrent freelance work alongside Java Multi Mandiri employment. Connected the Epayindo payment wallet to the Winpay gateway with logged, forward-to-merchant notifications, and built the RumahPro marketplace checkout on the Epayindo API with WhatsApp payment links.",
  },
  {
    organization: "Reksa Karya",
    period: "Sep 2019 - Jul 2020",
    relationship: "Freelance",
    functionalScope: "Software Engineer",
    summary:
      "Concurrent freelance work alongside Java Multi Mandiri employment. Built much of the Flutter client that replaced a React Native app and extended its Laravel API across authentication, assessment verification (coklit), correspondence, and receivables, keeping the device-token migration backward compatible with older clients.",
  },
];

/** Fragment id of an organization's entry on /experience, e.g. "ortu.dev" to "ortu-dev". */
export function experienceAnchor(organization: string) {
  return organization.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** The /experience entry behind a project's organization ("SoftwareSeni / Funraisin" is under SoftwareSeni). */
export function experienceFor(organization: string) {
  return experiences.find((experience) => experience.organization === organization.split(" / ")[0]);
}

/** The two most recent assignments for the homepage (assignments are newest first). */
export const homeAssignments = (experiences[0].assignments ?? [])
  .slice(0, 2)
  .map((assignment, index) => ({
    label: index === 0 ? "Current assignment" : "Previous assignment",
    name: assignment.name,
    period: assignment.period,
    description: assignment.summary,
    href: `/work/${assignment.slug}`,
  }));

/** Compact period for the homepage strip: "Aug-Sep 2022", "Oct 2022 - May 2025", "Jun 2025 - Present". */
function compactPeriod(period: string) {
  const [start, end] = period.split(" - ");
  if (!end || end === "Present") return `${start} - Present`;
  const [startMonth, startYear] = start.split(" ");
  const [endMonth, endYear] = end.split(" ");
  return startYear === endYear ? `${startMonth}-${endMonth} ${endYear}` : period;
}

/** Every assignment for the homepage employer strip, newest first. */
export const assignmentStrip = (experiences[0].assignments ?? []).map((assignment, index) => ({
  name: assignment.shortName ?? assignment.name,
  period: compactPeriod(assignment.period),
  current: index === 0,
  href: assignment.slug ? `/work/${assignment.slug}` : undefined,
}));

/** The capability tiles on /experience. Also supplies the chips on its /og card. */
export const capabilities: Array<[label: string, detail: string]> = [
  ["Backend systems", "APIs, business workflows, background jobs, payments"],
  ["Integrations and data", "Webhooks, external APIs, synchronization, data normalization"],
  ["Production engineering", "Reliability, observability, migrations, legacy compatibility"],
  ["Remote delivery", "Australian and New Zealand teams since 2021, mostly async through tickets and pull requests, with daily standups where the team ran them"],
  ["Full-stack delivery", "Backend APIs, admin tools, and the user-facing interfaces that depend on them"],
  ["Joining a codebase", "Nine of the ten employer and client systems in the work archive were already underway when I joined, seven of them in production. Pepy was my first Node.js project: I joined an existing product and owned its search sync and three OAuth integrations, then extended another team's TypeScript service on Moladin"],
];
