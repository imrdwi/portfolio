import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/shared/section-heading";
import { createMetadata } from "@/lib/metadata";
import { ogCards } from "@/lib/og-content";
import { siteChecks, stackAnchor, stackGroups } from "@/data/stack";
import { pageCopy } from "@/data/page-copy";

export const metadata = createMetadata({
  title: "Technical Stack",
  description: pageCopy.stack.meta,
  path: "/stack",
  card: ogCards.stack(),
});

export default function StackPage() {
  return (
    <div>
      <section className="border-b border-border bg-card">
        <div className="site-shell py-16 sm:py-24">
          <SectionHeading
            level="h1"
            title={pageCopy.stack.title}
            description={pageCopy.stack.description}
          />
        </div>
      </section>
      <section className="site-shell py-12 sm:py-20">
        <div className="border-b border-border">
          {stackGroups.map((group) => (
            <article key={group.label} id={stackAnchor(group.label)} className="grid border-t border-border py-8 lg:grid-cols-[15rem_1fr_15rem] lg:gap-8">
              <div>
                <h2 className="font-heading text-2xl font-semibold">{group.label}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{group.description}</p>
              </div>
              <ul className="mt-6 grid self-start gap-px bg-border sm:grid-cols-2 lg:mt-0">
                {group.items.map((item) => (
                  <li
                    key={item}
                    // An odd-length list would leave the container's bg-border showing
                    // through the empty half-row, which reads as a filled cell rather
                    // than whitespace. Let the last item close the row instead.
                    className="bg-card px-4 py-3 font-mono text-xs sm:[&:nth-child(odd):last-child]:col-span-2"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 lg:mt-0">
                <p className="field-label">Evidence</p>
                <ul className="mt-3 space-y-2">
                  {group.evidence.map((item) => (
                    <li key={item.label}><Link href={item.href} className="text-sm font-semibold text-signal hover:underline">{item.label} <ArrowRight className="ml-1 inline size-4" aria-hidden="true" /></Link></li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <section className="mt-12" aria-labelledby="site-checks">
          <h2 id="site-checks" className="font-heading text-2xl font-semibold">How this site verifies itself</h2>
          <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">A Playwright smoke suite runs against a production build of this site. It checks:</p>
          <ul className="mt-5 max-w-3xl list-disc space-y-2 pl-5 leading-7">
            {siteChecks.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p className="mt-5">
            <a href={siteChecks.source} className="text-sm font-semibold text-signal hover:underline">
              Read the tests <ArrowRight className="ml-1 inline size-4" aria-hidden="true" />
            </a>
          </p>
        </section>
        <div className="mt-12 border-t border-border pt-6">
          <h2 className="font-heading text-heading font-semibold">Open to Node.js roles</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-body">My deepest stack is PHP and Laravel, but I&apos;m open to Node.js and TypeScript-first roles. <Link href="/work/pepy" className="text-foreground underline decoration-signal underline-offset-4 hover:text-signal">Pepy</Link> was my first Node.js project, where I built the Trello integration and extended the MySQL-to-Elasticsearch sync;<Link href="/work/moladin-wms" className="text-foreground underline decoration-signal underline-offset-4 hover:text-signal">Moladin</Link> followed straight after, extending another team&apos;s TypeScript service. Most of my work carries across stacks: concurrency control, duplicate-payment protection, webhook recovery, provider isolation, and queued background work.</p>
        </div>
        <div className="mt-10 border-t border-border pt-6">
          <h2 className="font-heading text-heading font-semibold">Exploration, not production depth</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-body">I&apos;m currently exploring Go and Rust, but they&apos;re not included above because I haven&apos;t used them in production yet.</p>
        </div>
      </section>
    </div>
  );
}
