import { ArrowUpRight } from "lucide-react";
import { ProjectCard } from "@/components/shared/project-card";
import { SectionHeading } from "@/components/shared/section-heading";
import Link from "next/link";
import { projects } from "@/data/projects";
import { publicRepos } from "@/data/public-code";
import { pageCopy } from "@/data/page-copy";
import { createMetadata } from "@/lib/metadata";
import { ogCards } from "@/lib/og-content";
import { SITE_URL } from "@/lib/site";

export const metadata = createMetadata({
  title: "Engineering Work",
  description: pageCopy.work.meta,
  path: "/work",
  card: ogCards.work(),
});

export default function WorkPage() {
  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/work#collection`,
    name: "Engineering case studies by Rizki Kurniawan",
    description: pageCopy.work.meta,
    url: `${SITE_URL}/work`,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.seoTitle,
        url: `${SITE_URL}/work/${project.slug}`,
      })),
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="border-b border-border bg-card">
        <div className="site-shell py-12 sm:py-16">
          <SectionHeading
            level="h1"
            title={pageCopy.work.title}
            description={pageCopy.work.description}
          />
        </div>
      </section>
      <section className="site-shell py-10 sm:py-14" aria-labelledby="featured-work">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="featured-work" className="font-heading text-title font-semibold">Featured case studies</h2>
          <span className="font-mono text-xs text-muted-foreground">{featured.length} of {projects.length} systems</span>
        </div>
        <div className="mt-6 border-b border-border">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} headingLevel="h3" variant="featured" />
          ))}
        </div>
      </section>
      <section className="site-shell pb-12 sm:pb-16" aria-labelledby="other-work">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="other-work" className="font-heading text-title font-semibold">Other work</h2>
          <span className="font-mono text-xs text-muted-foreground">{others.length} systems</span>
        </div>
        <div className="mt-6 border-b border-border">
          {others.map((project) => (
            <ProjectCard key={project.slug} project={project} headingLevel="h3" variant="compact" />
          ))}
        </div>
      </section>
      <section className="border-t border-border bg-card" aria-labelledby="public-code">
        <div className="site-shell py-12 sm:py-16">
          <p className="technical-label">Public code</p>
          <h2 id="public-code" className="mt-3 font-heading text-title font-semibold">
            Code you can read
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-body">
            Client source stays private. The rebuilds here are written from scratch with fictional data and contain no client code.
          </p>
          <ul className="mt-8 border-b border-border">
            {publicRepos.map((repo) => (
              <li key={repo.name} className="grid gap-2 border-t border-border py-5 sm:grid-cols-[13rem_minmax(0,1fr)_11rem] sm:items-baseline sm:gap-5 sm:px-4">
                <a href={repo.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 justify-self-start font-mono text-sm font-medium underline decoration-1 underline-offset-4 hover:text-signal hover:decoration-2">
                  {repo.name}
                  <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
                  <span className="sr-only"> on GitHub (opens in a new tab)</span>
                </a>
                <p className="leading-relaxed text-body">{repo.summary}</p>
                {repo.related ? (
                  <Link href={repo.related.href} className="whitespace-nowrap text-sm font-semibold text-signal underline sm:justify-self-end decoration-1 underline-offset-4 hover:decoration-2">
                    {repo.related.label}
                  </Link>
                ) : (
                  <span aria-hidden="true" />
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
