import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/shared/project-card";
import { RaceEvidence } from "@/components/shared/race-evidence";
import { recognition } from "@/data/recognition";
import { SectionHeading } from "@/components/shared/section-heading";
import { profile } from "@/data/profile";
import { pageCopy } from "@/data/page-copy";
import { featuredProjects } from "@/data/projects";
import { assignmentStrip, experiences, homeAssignments } from "@/data/experience";
import { SITE_URL } from "@/lib/site";

const funraisinRecognition = recognition.funraisin;
import { createMetadata } from "@/lib/metadata";
import { ogCards } from "@/lib/og-content";

export const metadata = createMetadata({
  title: "Senior Software Engineer",
  absoluteTitle: profile.siteTitle,
  description: profile.seoDescription,
  path: "/",
  card: ogCards.home(),
});

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Rizki Kurniawan",
        url: SITE_URL,
        description: profile.seoDescription,
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        name: profile.siteTitle,
        url: SITE_URL,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="border-b border-border">
        <div className="site-shell grid gap-10 py-8 sm:py-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(24rem,0.85fr)] lg:items-center lg:gap-12 lg:py-14">
          <div>
            <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-heading text-xl font-semibold">{profile.name}</span>
              <span className="text-sm text-muted-foreground">{profile.location}</span>
            </p>
            <h1 className="mt-4 max-w-3xl font-heading text-display font-semibold">
              {pageCopy.home.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-body">
              {profile.headline}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="#selected-work">View case studies <ArrowRight /></Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/resume">Resume <ArrowRight /></Link>
              </Button>
            </div>
            {/* The four facts a recruiter scans for, as one ruled list rather than another card. */}
            <dl className="mt-8 grid gap-x-8 gap-y-4 border-t border-border pt-5 text-[0.9375rem] leading-snug sm:grid-cols-2">
              <div>
                <dt className="field-label">Experience</dt>
                <dd className="mt-1">{profile.experienceYears} years in production, since 2019</dd>
              </div>
              <div>
                <dt className="field-label">Core stack</dt>
                <dd className="mt-1">PHP and Laravel · Node.js and TypeScript · React and Next.js</dd>
              </div>
              <div>
                <dt className="field-label">Open to</dt>
                <dd className="mt-1">Remote senior software, backend, or full-stack roles, any timezone</dd>
              </div>
              <div>
                <dt className="field-label">Currently</dt>
                <dd className="mt-1">
                  <Link href={homeAssignments[0].href} className="font-semibold underline decoration-1 underline-offset-4 hover:text-signal hover:decoration-2">
                    {homeAssignments[0].name}
                  </Link>
                  <span className="text-muted-foreground">
                    {" "}via {experiences[0].organization}, since {homeAssignments[0].period.split(" - ")[0]}
                  </span>
                </dd>
              </div>
            </dl>
          </div>

          <RaceEvidence />
        </div>
      </section>

      {/* Names only: the periods live on /experience, and repeating them here made the strip wrap into a
          second timeline on phones. */}
      <section className="bg-card">
        <div className="site-shell flex flex-wrap items-baseline gap-x-5 gap-y-2 py-4 text-sm">
          <p className="text-muted-foreground">
            {experiences[0].organization} assignments since {experiences[0].period.split(" - ")[0].split(" ")[1]}
          </p>
          <ul aria-label={`${experiences[0].organization} assignments`} className="flex flex-wrap gap-x-5 gap-y-2">
            {assignmentStrip.map((assignment) => (
              <li key={assignment.name} className="whitespace-nowrap">
                {assignment.href ? (
                  <Link href={assignment.href} className="font-semibold underline decoration-border decoration-1 underline-offset-4 hover:text-signal hover:decoration-signal">
                    {assignment.name}
                  </Link>
                ) : (
                  <span className="font-semibold">{assignment.name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="selected-work" className="section-rule scroll-mt-16 bg-card">
        <div className="site-shell py-14 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              title="Selected production systems"
              description="Payment concurrency at Funraisin, CRM integration reliability at Leadplus, proven first-come allocation in my own warehouse-sale storefront, and dome, the platform that deploys it. Each one names the problem, what I did, and what changed."
            />
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <Link href="/work" className="font-semibold text-signal underline decoration-1 underline-offset-4 hover:decoration-2">
                Complete work archive
              </Link>
              {/* Client code is private, so the public rebuilds are the code a reviewer can actually read. */}
              <Link href="/work#public-code" className="font-semibold text-signal underline decoration-1 underline-offset-4 hover:decoration-2">
                Code you can read
              </Link>
            </div>
          </div>
          <div className="mt-10 border-b border-border">
            {featuredProjects.map((project) => <ProjectCard key={project.slug} project={project} variant="featured" />)}
          </div>
          <figure className="mt-12 grid gap-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-6">
            <Quote className="size-8 text-border-strong" aria-hidden="true" />
            <div>
              <blockquote className="max-w-3xl font-heading text-heading font-semibold sm:text-[1.75rem] sm:leading-snug">
                &ldquo;{funraisinRecognition.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm text-muted-foreground">
                {funraisinRecognition.by} - {funraisinRecognition.award}
              </figcaption>
            </div>
          </figure>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="site-shell flex flex-wrap items-center justify-between gap-4 py-10 sm:py-14">
          <p className="max-w-2xl text-lg leading-7 text-muted-foreground">
            Freelance engagements, earlier employment, and how I work.
          </p>
          <Link href="/experience#experience" className="whitespace-nowrap font-semibold text-signal underline decoration-1 underline-offset-4 hover:decoration-2">
            Full experience <ArrowRight className="ml-1 inline size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
