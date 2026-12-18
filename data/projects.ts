export type Project = {
  slug: string;
  title: string;
  organization: string;
  period: string;
  relationship: "Client assignment" | "Internal assignment" | "Employment" | "Freelance" | "Own product" | "Venture";
  role: string;
  type: string;
  link?: string;
  redirect?: string;
  summary: string;
  seoTitle: string;
  /** Headline for the case study's /og card. */
  ogTitle: string;
  /** Short, qualified proof for social previews when available. */
  ogEvidence?: string;
  seoDescription: string;
  intervention: string;
  evidence: string;
  /** Scannable "At a glance" bullets. 4-6 lines, one clause each. */
  glance: string[];
  inputs: string[];
  outputs: string[];
  stack: string[];
  status: "Production" | "Internal product" | "Pre-launch";
  featured?: boolean;
  /**
   * Prose summary for case studies that are not featured. When present, the
   * page leads with it and collapses the full story behind a disclosure.
   * Same evidence rule as the MDX: restate only what the story supports.
   */
  brief?: string;
  /** Last material content change (ISO 8601 with offset), for the sitemap. */
  contentDate?: string;
  /** First publish date; defaults to {@link defaultPublishedDate}. Set it for case studies added after launch. */
  publishedDate?: string;
};

/** Site launch. Every case study shipped with it, so it is the default publish date. */
export const defaultPublishedDate = "2026-09-03T23:37:42+07:00";

export const projects: Project[] = [
  {
    slug: "funraisin",
    title: "Funraisin",
    organization: "SoftwareSeni / Funraisin",
    period: "Jun 2025 - Present",
    relationship: "Client assignment",
    role: "Full-stack Engineer",
    type: "Fundraising SaaS",
    link: "https://funraisin.co",
    summary:
      "A fundraising platform running campaigns, donations, regular giving, events, and ticketing for charities in Australia and New Zealand, the UK and Europe, and the US and Canada.",
    seoTitle: "Payment Concurrency at Funraisin",
    ogTitle: "Payment concurrency",
    ogEvidence: "21 concurrent requests → 1 sale in a manual replay test",
    seoDescription:
      "How I used MySQL named locks and idempotent claims to protect fundraising payment paths under concurrency.",
    intervention:
      "Protected donation and raffle payments against concurrent requests, fixed a bulk import that failed on its first attempt, and delivered giving features across four template generations.",
    evidence:
      "A test with 21 concurrent requests left one raffle sale record after the fix, down from 21 before it.",
    glance: [
      "Stopped concurrent donations from overrunning a sponsor's matched-giving cap across seven donation paths",
      "Cut raffle sale records from 21 to 1 in a manual test with 21 concurrent requests",
      "Traced a PURL (personal campaign link) import that failed on its first attempt to CSV parsing of quoted and empty fields",
      "Built a progress share image whose URL changes with its content, so link previews update without a refresh job",
      "Rolled Intelligent Giving across four template generations behind a per-platform switch",
      "Traced donations stuck on the wrong campaign to a timestamp the Salesforce sync never saw change",
    ],
    inputs: ["Donation forms", "Stripe and PayPal", "Scheduled jobs", "CSV and CRM imports"],
    outputs: ["Campaign pages", "Regular giving schedules", "Salesforce sync", "Admin reporting"],
    stack: ["PHP", "MySQL", "Stripe", "PayPal", "Salesforce", "AWS S3", "CodeIgniter", "jQuery", "Bootstrap"],
    status: "Production",
    featured: true,
    contentDate: "2026-12-15T00:00:00+07:00",
  },
  {
    slug: "ootb-warehouse-sale",
    title: "OOTB Warehouse Sale Storefront",
    organization: "ortu.dev",
    period: "Oct 2025 - Present",
    relationship: "Own product",
    role: "Full-stack Engineer",
    type: "Pre-order storefront",
    link: "https://ootb26.ortu.dev",
    summary:
      "An independent pre-order storefront for Out of the Boox, the yearly Mizan Group book warehouse sale in Yogyakarta (not run by Mizan): customers order before anything is bought, and the copies found at the sale go out first come, first served.",
    seoTitle: "Proven First-Come Allocation for a Warehouse Sale",
    ogTitle: "Proven first-come allocation",
    seoDescription:
      "How I built a warehouse-sale pre-order storefront whose allocation rules are proved and checked in 369,050 cases, with per-book Postgres locks.",
    intervention:
      "Designed, built, and run the whole storefront: Google Sheet catalog sync, fuzzy search, bundle rules, ordering without payment, first-come allocation, and the admin tools used at the sale.",
    evidence:
      "Nine allocation rules proved and checked against 369,050 cases; property tests found a data bug and a double-submit race, both fixed.",
    glance: [
      "Allocation is a pure function of the receipts and the order queue, so re-running it is always safe",
      "Nine allocation rules proved on paper, then checked exhaustively (369,050 cases) and with fast-check",
      "Random API sequences against a real database found a data bug and a double-submit race, both fixed",
      "Found a deadlock between cancels and receipts, fixed the lock order, and added a test that fires them together",
      "Syncs a catalog of about 8,500 books from a Google Sheet every 30 minutes; a failed fetch writes nothing",
    ],
    inputs: ["Google Sheet catalog", "Customer orders", "Copies bought at the sale"],
    outputs: ["Allocation results", "Prefilled WhatsApp messages", "CSV shopping list"],
    stack: ["TypeScript", "Next.js", "NestJS", "PostgreSQL", "Drizzle", "Tailwind CSS", "Vitest", "fast-check", "pnpm", "Turborepo", "Docker", "Cloudflare Tunnel"],
    status: "Production",
    featured: true,
    publishedDate: "2026-12-01T00:00:00+07:00",
    contentDate: "2026-12-12T00:00:00+07:00",
  },
  {
    slug: "ortu-dev",
    title: "ortu.dev",
    organization: "ortu.dev",
    period: "Jan 2025 - Present",
    relationship: "Own product",
    role: "Full-stack Engineer",
    type: "Studio site and Discord mirror",
    link: "https://ortu.dev",
    summary:
      "My studio site, built as a Discord-style chat app around a real Discord server that a bot copies into SQLite.",
    seoTitle: "Mirroring a Live Discord Server at ortu.dev",
    ogTitle: "Mirroring a live Discord server",
    seoDescription:
      "How I built a studio site on a live Discord server: a bot writes members and presence to SQLite, and the site streams status changes over Server-Sent Events.",
    intervention:
      "Built the site, the Discord bot behind it, and the production deploy on my own server behind a Cloudflare Tunnel.",
    evidence:
      "Status changes reach open pages within about a second, through one shared watcher that reads changed rows and pushes them over Server-Sent Events.",
    glance: [
      "The bot stores message counts per member, channel, and day, never message text",
      "One shared watcher reads changed presence rows each second and streams them to every open page",
      "The bot replies with a playable embed when an Instagram, TikTok, X, or other social link won't play (14 sites), re-encoding video to fit Discord's cap",
      "Studio messages are rendered on the server, so first paint and crawlers see them",
    ],
    inputs: ["Discord gateway events", "Discord REST API", "Market and meme sources"],
    outputs: ["SQLite roster", "Server-Sent Events", "Playable link embeds"],
    stack: ["TypeScript", "Next.js", "Node.js", "SQLite", "Discord API", "Server-Sent Events", "Tailwind CSS", "Vitest", "Cloudflare R2", "Docker", "Cloudflare Tunnel"],
    status: "Production",
    brief:
      "My studio site, built to look and behave like a Discord server, with two sides: the studio (who I am, my work, a /hire form) and Orang Tua, a real community server. A Node bot watches the server and writes members, profiles, and presence to SQLite; it stores message counts per member, channel, and day, never message text. The site reads that file. One shared watcher checks for changed presence rows every second while anyone is connected and pushes them to every open page over Server-Sent Events, so a status change shows within about a second. The bot also replies with a playable embed when a link from Instagram, TikTok, X, or 11 other sites will not play in Discord.",
    publishedDate: "2026-12-01T00:00:00+07:00",
    contentDate: "2026-12-12T00:00:00+07:00",
  },
  {
    slug: "dome",
    title: "dome",
    organization: "ortu.dev",
    period: "Apr 2024 - Present",
    relationship: "Own product",
    role: "Full-stack Engineer",
    type: "Self-hosted deploy platform",
    summary:
      "The platform behind everything public on my home server: one edge, the routes and DNS behind it, sandboxed member apps claimed from Discord, and deploys on push.",
    seoTitle: "Running Untrusted Apps Next to Root at dome",
    ogTitle: "Untrusted apps next to root",
    seoDescription:
      "How I built a self-hosted deploy platform where one runner holds the Docker socket, member apps can't reach the home network, and deploys can roll back.",
    intervention:
      "Designed and built the whole platform: a NestJS API, a Next.js dashboard, a socket-holding runner, the edge Caddy config, the member sandbox and firewall, and the deploy pipeline.",
    evidence:
      "Runs ortu.dev, the OOTB storefront, and a client's shop in progress; of 45 pushes in the first eight days of deploy-on-push, 43 went live and the other two were caught and reported.",
    glance: [
      "Runs my own apps and a client's shop in progress, each deploying on push",
      "Only a small runner holds the Docker socket, and it refuses anything that is not a member's container",
      "Every member container gets the same fixed sandbox: 256 MB, half a CPU, no capabilities, read-only root",
      "Firewall rules in the mangle table keep member apps off the LAN and Tailscale, even after tailscaled reorders its chains",
      "Routes are database rows rendered into Caddy config, versioned, and refused while the live edge has drifted",
      "A deploy script with health waits, image tags, and a one-step rollback that restores the database only after a migration",
    ],
    inputs: ["Discord /claim requests", "GitHub pushes", "Docker and edge state", "Cloudflare zones"],
    outputs: ["Edge routes", "DNS records", "Sandboxed member containers", "Deploy notices in Discord"],
    stack: ["TypeScript", "NestJS", "Next.js", "SQLite", "Tailwind CSS", "Vitest", "pnpm", "Turborepo", "Docker", "Caddy", "Cloudflare API", "iptables", "zod"],
    status: "Internal product",
    featured: true,
    publishedDate: "2026-12-11T00:00:00+07:00",
    contentDate: "2026-12-12T00:00:00+07:00",
  },
  {
    slug: "leadplus",
    title: "Leadplus",
    organization: "SoftwareSeni / Reapit",
    period: "Oct 2022 - May 2025",
    relationship: "Client assignment",
    role: "Backend Engineer",
    type: "CRM integration platform",
    link: "https://agentpoint.com.au",
    // The live site now serves a certificate for another host; this is the last public copy from the assignment.
    redirect: "https://web.archive.org/web/20240530164908/https://www.agentpoint.com.au/",
    summary:
      "A real-estate data platform that reconciles listings, agents, and contacts from seven CRM providers across Australia, New Zealand, and the UK into one shared record model.",
    seoTitle: "CRM Integration Reliability at Leadplus",
    ogTitle: "CRM integration reliability",
    ogEvidence: "7 CRM providers · 8 downstream products · Provider fault isolation",
    seoDescription:
      "How I improved CRM reliability with provider throttling, webhook recovery, concurrency controls, and direct Cloudflare R2 uploads.",
    intervention:
      "Improved reliability across seven CRM integrations and led solution planning for Realty+ and the Attachment Service. Added provider controls, webhook recovery, and direct-to-R2 uploads.",
    evidence:
      "Across 7 CRM providers serving 8 downstream products, a failing provider's errors stayed with that provider, empty webhook signatures recovered on the next adapter run, and attachment traffic moved off the application servers.",
    glance: [
      "Reconciled 7 competing CRM providers into one canonical model serving 8 downstream products",
      "Contained provider errors with throttling, backoff, and queued adapter processing",
      "Traced a silent webhook failure that had been dropping client data to empty webhook signatures, then added the health check that catches it",
      "Scoped the Reapit webhook lock to each entity, so one listing's updates never overlap and no longer wait behind the whole account",
      "Moved file transfer off app servers to direct Cloudflare R2 uploads after large syncs left listings with dropped images",
      "Led solution-design planning for Realty+ and the Attachment Service, reviewed by other engineers before implementation",
    ],
    inputs: ["Agentbox", "PropertyHUB", "Reapit", "Rex", "VaultRE", "Console", "RateMyAgent"],
    outputs: ["Canonical records", "GraphQL consumers", "REAXML feeds", "Object storage"],
    stack: ["PHP", "Laravel", "GraphQL", "MongoDB", "MySQL", "Redis", "Laravel Horizon", "React", "AWS S3", "AWS Lambda", "Cloudflare Workers", "Cloudflare R2", "PHPUnit", "PHPStan", "Datadog"],
    status: "Production",
    featured: true,
    contentDate: "2026-12-12T00:00:00+07:00",
  },
  {
    slug: "moladin-wms",
    title: "Moladin Warehouse Management",
    organization: "SoftwareSeni / Moladin",
    period: "Aug 2022 - Sep 2022",
    relationship: "Client assignment",
    role: "Backend Engineer",
    type: "Warehouse operations",
    link: "https://moladin.com",
    summary:
      "Internal software tracking custody of used vehicles and their ownership documents as they move between warehouses.",
    seoTitle: "Warehouse Transfer Deadlines at Moladin",
    ogTitle: "Warehouse transfer deadlines",
    seoDescription:
      "How I built staged transfer deadlines, automated cancellation, audit history, and warehouse-scoped authorization for Moladin.",
    intervention:
      "Extended interwarehouse check-in with separate response and arrival deadlines, scheduled cancellation, warehouse-scoped actions, and backend capability flags.",
    evidence:
      "An expired transfer records whether the manager-response window or the arrival window ran out.",
    glance: [
      "Modeled two separate stalls in one interwarehouse transfer: waiting on a manager, waiting on the car to arrive",
      "Replaced a single timeout, which could not record which stage had stalled, with a deadline for each",
      "Closed both stale states on a five-minute scheduled sweep, with a distinct cancellation reason for each",
      "Kept borrow and buyout custody deadlines off Sunday, when the warehouse is closed",
      "Limited physical check-in and check-out to warehouse-related staff, with approval delegated to mapped coordinators",
      "Extended an existing service over a two-month assignment; the platform and its schema predated the assignment",
    ],
    inputs: ["Check-in requests", "Approvals", "Scheduled expiry jobs"],
    outputs: ["Custody state", "Inventory history", "Timeout notifications"],
    stack: ["TypeScript", "Node.js", "Express", "Sequelize", "Prisma", "MySQL"],
    status: "Production",
    brief:
      "A two-month SoftwareSeni assignment on Moladin's warehouse service, which tracks used cars and their BPKB ownership certificates as they move between warehouses. I extended an existing TypeScript and Express service whose design predated me. The main change gave interwarehouse transfers two deadlines, one for the manager's response and one for the car's arrival, so a scheduled sweep could cancel each stall with its own reason in the inventory history. I also kept borrow and buyout deadlines off Sundays, limited physical check-in and check-out to staff tied to the warehouse, and returned capability flags so the mobile app offered only actions the backend would accept. QA and I checked the Sunday and authorization rules by hand; the Sunday rule has no regression test.",
    contentDate: "2026-10-04T00:00:00+07:00",
  },
  {
    slug: "prasmuleli-cc",
    title: "Prasmul ELI Career Companion",
    organization: "Prasetiya Mulya University",
    period: "May 2022 - Jan 2024",
    relationship: "Freelance",
    role: "Full-stack Engineer",
    type: "Learning management",
    link: "https://prasmuleli-cc.id",
    redirect: "https://web.archive.org/web/20240411103635/https://prasmuleli-cc.id",
    summary:
      "A learning and career-companion platform for executive education programs.",
    seoTitle: "Verified Course Payments at Prasmul ELI",
    ogTitle: "Verified course payments",
    seoDescription:
      "How I connected verified Midtrans payments to enrollment, invoicing, SSO, and cross-application CoursePlayer provisioning at Prasmul ELI.",
    intervention:
      "Moved the public site from Vue to Laravel-rendered pages, built Midtrans payments, enrollment, CoursePlayer provisioning and the career program types, and added institutional SSO across the three applications.",
    evidence:
      "Course access followed confirmed Midtrans state, not the browser's return to a success page, checked by walking each transaction state through the sandbox.",
    glance: [
      "Carried a course purchase across six boundaries: sign-in, payment, enrollment, invoicing, provisioning, content access",
      "Granted access from a verified Midtrans callback, never from the browser returning to a success URL",
      "Moved the public experience from Vue to Laravel-rendered pages to meet an SEO indexing requirement",
      "Provisioned Career Companion accounts into CoursePlayer, a separate application with its own users",
      "Backfilled existing accounts with a command that reported each rejection and carried on",
      "Direct client engagement; other engineers worked on CoursePlayer and GoCampus",
    ],
    inputs: ["Institutional identity", "Midtrans payments", "Program content", "Career activity"],
    outputs: ["Authenticated sessions", "Enrollments and invoices", "CoursePlayer access", "Career records"],
    stack: ["PHP", "Laravel", "Vue", "Blade", "Tailwind CSS", "MySQL", "Midtrans", "Google Cloud Platform"],
    status: "Production",
    brief:
      "A direct freelance engagement with Prasetiya Mulya University, concurrent with my SoftwareSeni role, covering executive-course enrollment and payments. Most of my backend work sat on the path from purchase to access: Midtrans checkout with callback signature and status-API checks before any enrollment, invoice PDFs and confirmation email after a verified payment, and account provisioning into CoursePlayer, a separate Laravel application, so learners could open paid content without signing in again. I also built voucher enrollment on the normal order and enrollment records, investigated issues over SSH on the application's Google Cloud server, and integrated the university's private SSO package while the public pages moved from Vue to server-rendered Laravel for search indexing. I walked each payment state through the Midtrans sandbox one at a time.",
    contentDate: "2026-12-15T00:00:00+07:00",
  },
  {
    slug: "pepy",
    title: "Pepy",
    organization: "SoftwareSeni",
    period: "Mar 2022 - Aug 2022",
    relationship: "Internal assignment",
    role: "Backend Engineer",
    type: "Project management",
    link: "https://pepy.app",
    summary:
      "SoftwareSeni's time-tracking and planner product, pulling work items from the tools teams already used.",
    seoTitle: "Search Synchronization at Pepy",
    ogTitle: "Search synchronization",
    seoDescription:
      "How I kept a MySQL-to-Elasticsearch search copy in step with its source, reindexed it when production drifted, and built Pepy's Trello integration.",
    intervention:
      "Extended the MySQL-to-Elasticsearch sync and built the Trello integration for a multi-tenant time-tracking product.",
    evidence:
      "Alias-based reindexing made a rebuild a repeatable command that did not take search offline.",
    glance: [
      "Wrote the reindex migrations and seeders that rebuild Elasticsearch into a new index behind the existing alias, without emptying the live one",
      "Traced active staff showing as Registered in production to the Elasticsearch user index, and fixed it with a repeatable users reindex",
      "Extended the per-model field lists and converters that declare the MySQL-to-Elasticsearch mapping next to each model",
      "Built the Trello integration, including recovery when a user revokes access from Trello's side, and GitLab's authorization-code exchange and project and board settings; fixed Google sign-up",
      "Built sub-projects from the migration to the search endpoints, then handed the branch over to finish",
      "A tech lead reviewed every merge request before it reached staging",
    ],
    inputs: ["Trello boards", "GitLab projects", "Google Calendar", "Internal HR system"],
    outputs: ["REST APIs", "Search index", "Timesheets", "Reports"],
    stack: ["Node.js", "Express", "MySQL", "Elasticsearch", "React", "Trello API", "GitLab API", "Sentry"],
    status: "Production",
    brief:
      "SoftwareSeni's own multi-tenant time-tracking product, used internally and by the client Agentpoint. It was my first Node.js project, joining an existing codebase. Pepy keeps transactional data in MySQL and a search copy in Elasticsearch, and much of my six months touched that copy. Each model declares its searchable fields and a pair of converters next to it, so a schema change has an explicit checklist in review; I extended that pattern rather than designed it. When production showed active staff as Registered, I had DevOps check the database and the Elasticsearch user index, and fixed it with a seeder that reindexes users. A rebuild indexes into a new index and repoints an alias, so search stays up during a reindex. I also built the Trello integration, including recovery when a user revokes access from Trello's side, built GitLab's authorization-code exchange and project and board settings, and fixed Google sign-up for team plans.",
    contentDate: "2026-12-15T00:00:00+07:00",
  },
  {
    slug: "mychatlab",
    title: "MyChatLab",
    organization: "SoftwareSeni / Fun Gum",
    period: "Aug 2021 - Feb 2022",
    relationship: "Client assignment",
    role: "Full-stack Engineer",
    type: "Education platform",
    link: "https://lexolab.com",
    redirect: "https://web.archive.org/web/20231211220852/https://lexolab.com",
    summary:
      "A gamified English-learning product for children, sold to parents by subscription and to schools through teacher accounts.",
    seoTitle: "Subscription Reliability at MyChatLab",
    ogTitle: "Subscription reliability",
    seoDescription:
      "How I managed subscription state across three payment providers and traced a production slowdown to cross-region database latency.",
    intervention:
      "Owned subscription and payment workflows across three providers, along with error monitoring and supporting work on the React student app.",
    evidence:
      "Traced a two-to-four-minute operation to cross-region database latency by comparing the same script on two servers.",
    glance: [
      "Traced a two-to-four-minute lesson operation to cross-region database latency, added on every query",
      "Found it by comparison: the same script run from Indonesia, then from Australia",
      "Measured a query rewrite taking one path from ~20 seconds to ~3 seconds; the team chose indexes instead",
      "Reconciled subscription state written by Stripe, Midtrans, and WooCommerce into one record",
      "Traced two screens disagreeing on the same metric to definition drift, not a broken query",
      "One of the engineers on an established team; architecture and hosting decisions were not mine",
    ],
    inputs: ["Stripe", "Midtrans", "WooCommerce", "Learning activity"],
    outputs: ["Subscription state", "Localized email", "Admin reporting"],
    stack: ["PHP", "Laravel", "MySQL", "React", "Stripe", "Midtrans", "Sentry", "jQuery", "Bootstrap"],
    status: "Production",
    brief:
      "A six-month SoftwareSeni assignment on a children's English-learning product for Fun Gum in Auckland, where I was one of the engineers on an established team. Subscription state decided what a child, parent, or teacher could open, and three providers wrote into it: Stripe, Midtrans, and WooCommerce. I worked through that lifecycle, including a signup bug that wrote plain \"Paid\" instead of the monthly status, confirmed by reading the database row after a real checkout. The finding I would point to first is a diagnosis: lesson skips took two to four minutes, and running the same script from an Indonesian and an Australian server traced it to latency against the RDS database in Australia. I reported it so the hosting decision stayed with the team.",
    contentDate: "2026-12-15T00:00:00+07:00",
  },
  {
    slug: "epayindo",
    title: "Epayindo",
    organization: "PT Ciberindo Makmur Sejahtera",
    period: "Dec 2019 - Jan 2020",
    relationship: "Freelance",
    role: "Backend Engineer",
    type: "Payment wallet and marketplace checkout",
    link: "https://epayindo.com",
    summary:
      "A Laravel payment wallet connected to the Winpay gateway, and a digital marketplace whose checkout ran through it.",
    seoTitle: "Payment Gateway and Marketplace Checkout at Epayindo",
    ogTitle: "Payment gateway and marketplace checkout",
    seoDescription:
      "How I connected a Laravel payment wallet to the Winpay gateway and built the marketplace checkout that created payments through its API.",
    intervention:
      "Built the Winpay payment and notification path in the Epayindo wallet, merchant notification forwarding, and the RumahPro checkout that created Epayindo transactions and sent payment links by WhatsApp.",
    evidence:
      "Both applications ran in production, with RumahPro orders paid through Epayindo payment links.",
    glance: [
      "Freelance work, concurrent with my job at Java Multi Mandiri",
      "Both applications started from purchased scripts; the gateway work and the integration between them were mine",
      "Logged every Winpay notification before acting on it, then forwarded the outcome to the merchant's notification URL",
      "Credited the wallet only when a successful notification found the transaction unpaid, so a repeated callback did not credit twice",
      "RumahPro checkout created an Epayindo transaction, stored its ID on the order, and sent the payment link by WhatsApp and email",
    ],
    inputs: ["Winpay notifications", "Marketplace orders"],
    outputs: ["Wallet credits", "Merchant notifications", "Payment links"],
    stack: ["PHP", "Laravel", "MySQL", "REST APIs", "Winpay", "WhatsApp API"],
    status: "Production",
    brief:
      "Freelance work for PT Ciberindo Makmur Sejahtera, concurrent with my job at Java Multi Mandiri, across two Laravel applications built from purchased scripts: Epayindo, a payment wallet, and RumahPro, a digital marketplace. In Epayindo I added the Winpay gateway: payment requests that stored Winpay's status and listener URLs against the transaction, and a notification endpoint that logged each callback, forwarded the outcome to the merchant's notification URL, and credited the wallet only if the transaction was not already paid. In RumahPro I built the checkout that signed in to the Epayindo API, created the transaction, saved its ID on the order, and sent the customer the payment link by WhatsApp and email.",
    publishedDate: "2026-10-30T00:00:00+07:00",
    contentDate: "2026-10-30T00:00:00+07:00",
  },
  {
    slug: "e-pnbp-mobile",
    title: "e-PNBP Mobile",
    organization: "Reksa Karya",
    period: "Sep 2019 - Jul 2020",
    relationship: "Freelance",
    role: "Software Engineer",
    type: "Government revenue platform",
    link: "https://reksa.co.id",
    summary:
      "A Flutter staff application and Laravel API for Indonesian non-tax state revenue workflows.",
    seoTitle: "Mobile Revenue APIs at e-PNBP",
    ogTitle: "Mobile revenue APIs",
    seoDescription:
      "How I extended Flutter and Laravel APIs for government revenue workflows with backward-compatible, revocable device tokens.",
    intervention:
      "Implemented much of the Flutter client that replaced a React Native app, and extended its Laravel API across authentication, assessment verification (coklit), correspondence, receivables, and telecom and postal data.",
    evidence:
      "Older app builds kept signing in after the move to revocable device tokens, and postal figures in the app matched the web application.",
    glance: [
      "Replaced a React Native staff client with Flutter, shipped through initial release and v1.0.1",
      "Represented two revenue workflows, telecom BHP/USO and postal KPLPU, through one mobile API",
      "Checked the postal figures against the web application for the same operator; they matched",
      "Migrated authentication to revocable Sanctum device tokens with no client cutover",
      "Older builds still sending the legacy bearer token kept authenticating through a fallback",
      "Early-career work; the revenue rules, the original API, and the web platform belonged to the existing team",
    ],
    inputs: ["Staff identity", "Revenue records", "Correspondence"],
    outputs: ["Mobile workflows", "API representations", "Device sessions"],
    stack: ["Dart", "Flutter", "PHP", "Laravel", "MySQL", "REST APIs", "Firebase"],
    status: "Production",
    brief:
      "Freelance work for Reksa Karya, concurrent with my job at Java Multi Mandiri and early in my career, on a government system for non-tax state revenue from telecom and postal operators. I built much of a Flutter staff app that replaced an earlier React Native client, and extended the Laravel mobile API behind it. Revenue calculations stayed on the server. The API branched on billing category so postal records got their own mappings, and I compared one operator's postal figures in the mobile app against the web application to confirm they matched. I also moved sign-in to revocable Sanctum device tokens while older builds kept working through a legacy-token fallback.",
    contentDate: "2026-11-16T00:00:00+07:00",
  },
  {
    slug: "stockraken",
    title: "Stockraken",
    organization: "Java Multi Mandiri",
    period: "Jul 2019 - Jul 2021",
    relationship: "Employment",
    role: "Backend Engineer",
    type: "Omnichannel commerce",
    link: "https://clickoding.id",
    redirect: "https://web.archive.org/web/20250330063026/https://clickoding.id",
    summary:
      "Inventory, marketplace, and point-of-sale workflows sharing one internal stock record.",
    seoTitle: "Shopee Stock Reliability at Stockraken",
    ogTitle: "Shopee stock reliability",
    seoDescription:
      "How I isolated partial Shopee failures and built stock mapping, inline synchronization, and inventory reconciliation for Stockraken.",
    intervention:
      "Built application-layer Shopee workflows, variant mapping, inline stock updates, and warehouse reconciliation around a shared inventory model.",
    evidence:
      "One failing Shopee store no longer stopped the order sync for every connected store; operators saw which stores failed and why.",
    glance: [
      "A 404 from one Shopee store used to stop the order sync for every connected store",
      "Carried the run on to the stores that responded, with the failing store's error preserved",
      "Mapped each local variant to a Shopee store, item, and variation so both stock values could be compared",
      "Added manual synchronization for when an inline push left local stock updated and the listing stale",
      "Turned a physical stock count difference into a recorded warehouse movement, not an overwrite",
      "Early-career work; the inventory model and the private Shopee client package were already in place",
    ],
    inputs: ["Shopee", "Point of sale", "Central inventory"],
    outputs: ["Inventory state", "Orders", "Reconciliation"],
    stack: ["PHP", "Laravel", "PostgreSQL", "jQuery", "Bootstrap", "Electron"],
    status: "Production",
    brief:
      "Early-career work at Java Multi Mandiri on a Laravel inventory backend shared by warehouses, direct sales, Shopee stores, and an Electron point-of-sale client. I built the application layer around an existing Shopee client package: order retrieval that carried on past a failing store and told operators which one had failed, and an explicit mapping between each local variant and its Shopee listing. Stock pushes to Shopee ran inline, so the two values could still drift after a rate limit or failed request; a manual sync let operators compare both and push again. I also worked on stock-opname corrections, which record a physical-count difference as an inbound or outbound movement with warehouse context.",
    contentDate: "2026-10-04T00:00:00+07:00",
  },
  {
    slug: "es3-kula",
    title: "ES3-KULA",
    organization: "Java Multi Mandiri",
    period: "Jul 2019 - Jul 2021",
    relationship: "Employment",
    role: "Full-stack Engineer",
    type: "Internal ERP and CRM",
    link: "https://clickoding.id",
    redirect: "https://web.archive.org/web/20250330063026/https://clickoding.id",
    summary:
      "An internal Laravel ERP and CRM for sales, customer, reporting, and employee workflows.",
    seoTitle: "ERP Workflows and Odoo Migration at ES3-KULA",
    ogTitle: "ERP workflows and an Odoo migration",
    seoDescription:
      "How I built invoice, receipt, and multi-assignee issue workflows in a Laravel ERP, then wrote the Python Odoo modules that carried them into production on Odoo.",
    intervention:
      "Built invoice, receipt, internal-sales-order, and IT issue workflows, then contributed to order confirmation, delivery, reporting, and permission-aware interfaces.",
    evidence:
      "Receipts above an invoice's remaining balance were rejected, an exact-balance receipt was accepted, and closed issues kept their history after moving to multiple assignees.",
    glance: [
      "Built the invoice and receipt workflow, keeping partial payments within the remaining invoice balance",
      "Moved IT issue assignment from one technician to several without losing issue history",
      "Combined selected quotations into one order confirmation, keeping customer, pricing, and validity for invoicing",
      "Contributed to delivery orders that could not be published while an item lacked a serial number",
      "Moved core ERP functionality onto Odoo through custom Python modules that staff used in production",
    ],
    inputs: ["Sales operations", "Customer records", "Staff workflows"],
    outputs: ["ERP records", "CRM workflows", "Reports"],
    stack: ["PHP", "Laravel", "MySQL", "jQuery", "Bootstrap", "Python", "Odoo"],
    status: "Production",
    brief:
      "An internal Laravel ERP and CRM at Java Multi Mandiri, early in my career, where I implemented assigned slices inside a team-built system. I owned the invoice feature: item recalculation, partial customer receipts that reject anything above the remaining balance, and paid status once receipts reach the total, which I checked against a real invoice on both sides of that limit. I also changed IT issue assignment to support several technicians, migrating the existing data and confirming that closed issues kept their history. When the business moved the ERP onto Odoo, I wrote the Python modules that carried this functionality across, and staff used them in production before I left.",
    contentDate: "2026-10-04T00:00:00+07:00",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
