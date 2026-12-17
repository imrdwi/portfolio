export const profile = {
  name: "Rizki Kurniawan",
  alternateNames: ["Rizki", "Rizki K", "rizkik"],
  title: "Senior Software Engineer",
  /** Home page and default <title>: name, role and the three stacks, kept near 60 characters. */
  siteTitle: "Rizki Kurniawan | Senior Software Engineer: PHP, Node.js, React",
  location: "Yogyakarta, Indonesia",
  email: "hello@rizki.me",
  experienceYears: "7+",
  headline:
    "I build and improve production systems: APIs, third-party integrations, payment workflows, and data synchronization, usually in mature codebases. Remote for Australian and New Zealand teams since 2021.",
  summary:
    "Senior Software Engineer with 7+ years building reliable APIs, payment workflows, third-party integrations, and data synchronization. Most of my depth is on the backend, in PHP and Laravel and in Node.js and TypeScript, and I build the frontends too, in React and Next.js. Working remotely with teams in Australia and New Zealand since 2021.",
  positioning:
    "Most of my work is backend engineering: APIs, business workflows, integrations, background jobs, payment systems, and data synchronization between services. I also build the interfaces on top, from template generations on client platforms to my own storefront and community site. I am comfortable working in mature codebases where new features have to coexist with existing behavior and production constraints. I have worked this way remotely from Yogyakarta since 2021, with teams in Australia and New Zealand, on platforms whose clients are in Australia, New Zealand, the UK, Europe, the US, and Canada.",
  availability: "Open to remote senior software, backend, or full-stack roles: full-time, contract, or freelance.",

  /** Details for /contact. `availability` stays one line for the OG cards. */
  engagementDetails: [
    ["Engagement", "Remote from Indonesia, as a contractor or through an employer of record."],
    ["Location", "Yogyakarta, Indonesia \u00b7 UTC+7"],
    ["Working hours", "Flexible: I can work to any team's timezone."],
  ] as Array<[label: string, value: string]>,
  /** One-line engagement summary for the résumé header. */
  engagementSummary: "Remote from Indonesia \u00b7 Contractor or EOR \u00b7 UTC+7",
  languages: "English (professional working), Indonesian (native)",
  seoDescription:
    "Rizki Kurniawan, Senior Software Engineer: 7+ years on payments, CRM integrations, and data systems in PHP, Laravel, Node.js, and React. Remote since 2021.",

  linkedin: "https://linkedin.com/in/imrdwi",
  github: "https://github.com/imrdwi",
  
} as const;
