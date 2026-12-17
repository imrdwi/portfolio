import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { MdxImage } from "@/mdx-components";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SystemTopology } from "@/components/shared/system-topology";
import { EngineeringDiagram } from "@/components/shared/engineering-diagram";
import { FullStory } from "@/components/shared/full-story";
import {
  Action,
  Contributed,
  Contribution,
  Contributions,
  Owned,
  Problem,
  Result,
  Scope,
  Story,
  sectionAnchor,
  SectionH2,
  storyAnchor,
  TeamOwned,
  Tradeoff,
} from "@/components/shared/case-study-story";
import { CaseStudyTocAside, CaseStudyTocBar, type TocItem } from "@/components/shared/case-study-toc";
import { getAllCaseStudies, getCaseStudyBySlug } from "@/lib/case-studies";
import { ogImage } from "@/lib/metadata";
import { ogCardForProject } from "@/lib/og-content";
import { defaultPublishedDate } from "@/data/projects";
import { experienceAnchor, experienceFor } from "@/data/experience";
import { stackAnchor, stackGroupFor } from "@/data/stack";
import { recognition } from "@/data/recognition";
import { SITE_URL } from "@/lib/site";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCaseStudies().map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return {};

  const { project } = study;
  const path = `/work/${slug}`;
  const card = ogCardForProject(slug);
  const images = card ? [ogImage(path, card)] : undefined;
  // og:type is "article" here, so LinkedIn and other scrapers look for
  // article:published_time. The website-typed pages have no equivalent.
  const publishedTime = project.publishedDate ?? defaultPublishedDate;
  const modifiedTime = project.contentDate ?? publishedTime;
  // Shared titles carry the name explicitly; these are the most-shared pages.
  const socialTitle = `${project.seoTitle} | Rizki Kurniawan`;
  return {
    title: project.seoTitle,
    description: project.seoDescription,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description: project.seoDescription,
      type: "article",
      locale: "en_US",
      url: path,
      siteName: "Rizki Kurniawan",
      publishedTime,
      modifiedTime,
      authors: ["Rizki Kurniawan"],
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      ...(images ? { images } : {}),
      title: socialTitle,
      description: project.seoDescription,
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  const { project, content } = study;
  const experience = experienceFor(project.organization);
  const praise = recognition[project.slug];
  const studies = getAllCaseStudies();
  const index = studies.findIndex((entry) => entry.slug === slug);
  const previous = studies[index - 1]?.project;
  const next = studies[index + 1]?.project;
  // Authored Story props are literal strings; keep jump links in step with their titles.
  const storyTitles = Array.from(content.matchAll(/<Story\b[^>]*\btitle="([^"]+)"/g), (match) => match[1]);
  // Rough reading time for the collapsed story: prose words only, tags stripped.
  const storyWords = content.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  // Table of contents in document order: each markdown h2, with the stories that follow it nested under it.
  const toc: TocItem[] = [
    ...(project.brief ? [{ id: "summary", label: "Summary" }] : []),
    { id: "at-a-glance", label: "At a glance" },
  ];
  for (const match of content.matchAll(/^## (.+)$|<Story\b[^>]*\btitle="([^"]+)"/gm)) {
    if (match[1]) toc.push({ id: sectionAnchor(match[1].trim()), label: match[1].trim(), children: [] });
    else toc.at(-1)?.children?.push({ id: storyAnchor(match[2]), label: match[2] });
  }
  const storyMeta = `${storyTitles.length} stories · ~${Math.max(1, Math.round(storyWords / 230))} min read`;
  const url = `${SITE_URL}/work/${project.slug}`;
  const card = ogCardForProject(slug);
  const modified = project.contentDate ?? project.publishedDate ?? defaultPublishedDate;
  // The visible "Updated" date and dateModified come from the same value, as Google asks for byline dates.
  const updated = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Jakarta" }).format(new Date(modified));
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: project.seoTitle,
        description: project.seoDescription,
        url,
        mainEntityOfPage: url,
        // Inline name and url as well as the @id, so the author resolves without the layout's Person block.
        author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Rizki Kurniawan", url: SITE_URL },
        ...(card ? { image: `${SITE_URL}${ogImage(`/work/${project.slug}`, card).url}` } : {}),
        isPartOf: { "@id": `${SITE_URL}/#website` },
        datePublished: project.publishedDate ?? defaultPublishedDate,
        dateModified: modified,
        keywords: project.stack,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Work",
            item: `${SITE_URL}/work`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: url,
          },
        ],
      },
    ],
  };

  const story = (
    <>
      <div className="pb-10">
        <SystemTopology
          inputs={project.inputs}
          outputs={project.outputs}
          centerLabel={project.type}
          caption="What this system takes in, and what reads from it."
        />
      </div>

      <div className="border-t border-border">
        <div className="prose max-w-none">
          <MDXRemote
            source={content}
            components={{
              h2: SectionH2,
              Story,
              Diagram: EngineeringDiagram,
              Problem,
              Action,
              Result,
              Tradeoff,
              Contributions,
              Contribution,
              Scope,
              Owned,
              Contributed,
              TeamOwned,
              Img: MdxImage,
              img: MdxImage,
            }}
          />
        </div>
      </div>
    </>
  );

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <header className="border-b border-border bg-card">
        <div className="site-shell py-10 sm:py-14">
          <Link href="/work" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-signal">
            <ArrowLeft className="size-4" /> Complete work archive
          </Link>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_18rem] lg:items-start">
            <div>
              <p className="technical-label">
                {project.status} / {project.type}
                <span className="font-normal text-muted-foreground"> · Updated <time dateTime={modified}>{updated}</time></span>
              </p>
              <h1 className="mt-3 max-w-5xl font-heading text-display font-semibold">
                {project.title}
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-body sm:text-xl">{project.summary}</p>
              {/* The outcome sits on the first screen, so a reader skimming the header leaves with the result. */}
              <div className="mt-5 max-w-3xl">
                <p className="field-label">Outcome</p>
                <p className="mt-1 text-lg font-medium leading-relaxed text-foreground">{project.evidence}</p>
              </div>
              {praise ? (
                <figure className="mt-8 max-w-3xl border-t border-border pt-5">
                  <blockquote className="text-lg font-semibold leading-7">&ldquo;{praise.quote}&rdquo;</blockquote>
                  <figcaption className="mt-2 text-sm text-muted-foreground">
                    {praise.by} - {praise.award}
                  </figcaption>
                </figure>
              ) : null}
            </div>
            <dl className="grid grid-cols-2 gap-x-6 border-t border-border text-sm lg:grid-cols-1">
              <div className="col-span-2 border-b border-border py-3 lg:col-span-1">
                <dt className="field-label">Relationship</dt>
                <dd className="mt-1">
                  {project.relationship} ·{" "}
                  {experience ? (
                    <Link href={`/experience#${experienceAnchor(experience.organization)}`} className="underline decoration-border underline-offset-4 hover:text-signal hover:decoration-signal">
                      {project.organization}
                    </Link>
                  ) : (
                    project.organization
                  )}
                </dd>
              </div>
              <div className="border-b border-border py-3">
                <dt className="field-label">Role</dt>
                <dd className="mt-1">{project.role}</dd>
              </div>
              <div className="border-b border-border py-3">
                <dt className="field-label">Period</dt>
                <dd className="mt-1">{project.period}</dd>
              </div>
              {project.link ? (
                <div className="col-span-2 border-b border-border py-3 lg:col-span-1">
                  <dt className="field-label">Website</dt>
                  <dd className="mt-1">
                    <a
                      href={project.redirect ? project.redirect : project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all text-signal underline decoration-signal/40 underline-offset-4 transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                    >
                      {project.link}
                      <ExternalLink className="ml-1.5 inline size-3.5" aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    {project.redirect ? <span className="text-muted-foreground"> (archived copy)</span> : null}
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>
        </div>
      </header>

      {/* One column of reading width, with the table of contents beside it from 1024px up and as a bar
          under the site header below that. Everything shares the header's left edge. The bar sits
          directly in this wrapper so it stays stuck for the whole article. */}
      <div className="site-shell pb-16 sm:pb-24 lg:grid lg:grid-cols-[minmax(0,48rem)_13rem] lg:justify-between lg:gap-10 xl:grid-cols-[minmax(0,48rem)_15rem] xl:gap-16">
        <CaseStudyTocBar items={toc} />
        <aside className="hidden lg:order-2 lg:block lg:pt-14">
          <CaseStudyTocAside items={toc} />
        </aside>
        <div className="min-w-0">
          {project.brief ? (
            <section className="pt-10 sm:pt-14" aria-labelledby="summary">
              <h2 id="summary" className="font-heading text-title font-semibold">Summary</h2>
              <p className="mt-4 max-w-[68ch] text-lg leading-relaxed text-body">{project.brief}</p>
            </section>
          ) : null}

          <section className="py-10 sm:py-14" aria-labelledby="at-a-glance">
            <h2 id="at-a-glance" className="font-heading text-title font-semibold">At a glance</h2>
            <div className="mt-5 bg-card p-5 sm:p-6">
              <ul className="space-y-3">
                {project.glance.map((point) => (
                  <li key={point} className="flex gap-3 leading-relaxed">
                    <span aria-hidden="true" className="text-border-strong">&mdash;</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-border pt-4 leading-relaxed">
                <span className="field-label">Stack:</span>{" "}
                {project.stack.map((item, index) => {
                  const group = stackGroupFor(item);
                  return (
                    <span key={item}>
                      {index > 0 ? ", " : null}
                      {group ? (
                        <Link href={`/stack#${stackAnchor(group.label)}`} className="underline decoration-border underline-offset-4 hover:text-signal hover:decoration-signal">
                          {item}
                        </Link>
                      ) : (
                        item
                      )}
                    </span>
                  );
                })}
              </p>
              {storyTitles.length > 0 ? (
                <nav aria-label="Engineering stories" className="mt-5 border-t border-border pt-4">
                  <p className="field-label">Jump to a story</p>
                  <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
                    {storyTitles.map((title) => (
                      <li key={title}>
                        <a href={`#${storyAnchor(title)}`} className="inline-flex min-h-8 items-center text-sm font-semibold text-signal underline underline-offset-4">
                          {title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ) : null}
            </div>
          </section>

          {project.brief ? <FullStory meta={storyMeta}>{story}</FullStory> : story}
        </div>
      </div>

      <footer className="border-t border-border bg-card">
        <div className="site-shell flex flex-wrap items-center justify-between gap-6 py-10">
          <div>
            <h2 className="font-heading text-heading font-semibold">Other systems I have worked on</h2>
          </div>
          <Button asChild variant="outline"><Link href="/work">All work <ArrowRight /></Link></Button>
        </div>
        <nav aria-label="Other case studies" className="site-shell grid gap-6 pb-10 sm:grid-cols-2">
          {previous ? (
            <Link href={`/work/${previous.slug}`} rel="prev" className="border-t border-border pt-5 hover:text-signal">
              <span className="field-label">Previous case study</span>
              <span className="mt-2 block font-heading text-heading font-semibold">{previous.title}</span>
            </Link>
          ) : null}
          {next ? (
            <Link href={`/work/${next.slug}`} rel="next" className="border-t border-border pt-5 hover:text-signal sm:col-start-2 sm:text-right">
              <span className="field-label">Next case study</span>
              <span className="mt-2 block font-heading text-heading font-semibold">{next.title}</span>
            </Link>
          ) : null}
        </nav>
      </footer>
    </article>
  );
}
