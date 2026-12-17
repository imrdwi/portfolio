import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ExperienceTimeline } from "@/components/shared/experience-timeline";
import { SectionHeading } from "@/components/shared/section-heading";
import { capabilities } from "@/data/experience";
import { profile } from "@/data/profile";
import { pageCopy } from "@/data/page-copy";
import { createMetadata } from "@/lib/metadata";
import { ogCards } from "@/lib/og-content";

export const metadata = createMetadata({
  title: "Experience",
  description: pageCopy.experience.meta,
  path: "/experience",
  card: ogCards.experience(),
});

export default function ExperiencePage() {
  return (
    <div>
      <section className="border-b border-border bg-card">
        <div className="site-shell py-12 sm:py-16">
          <SectionHeading
            level="h1"
            title={pageCopy.experience.title}
            description={pageCopy.experience.description}
          />
          <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-sm font-semibold">
            {[
              ["#experience", "Employment and assignments"],
              ["#how-i-work", "How I work"],
              ["#about", "About me"],
            ].map(([href, label]) => (
              <a key={href} href={href} className="inline-flex min-h-11 items-center text-signal underline decoration-1 underline-offset-4 hover:decoration-2">
                {label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Employment comes first: it is what most visitors to this page are looking for. */}
      <section id="experience" className="site-shell py-12 sm:py-16">
        <SectionHeading
          title="Employment and client assignments"
          description="SoftwareSeni assignments are nested under one employer. Direct freelance work is listed separately."
        />
        <div className="mt-8"><ExperienceTimeline /></div>
      </section>

      <section id="how-i-work" className="section-rule bg-card">
        <div className="site-shell grid gap-10 py-12 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <h2 className="font-heading text-title font-semibold">How I work</h2>
            <p className="mt-4 text-xl leading-relaxed text-foreground">
              I trace the current behavior before changing it, keep existing configuration working, and check the result in production after release.
            </p>
            <div className="mt-6 max-w-[68ch] space-y-5 leading-relaxed text-body">
              <p>{profile.positioning}</p>
              <p>
                Most of my work has been client assignments, so I have joined existing codebases cold more often than I have started new ones, and taken assigned work through planning, implementation, review, and release. On each assignment the first job is working out which constraints are fixed and which are open. The revenue rules at e-PNBP and the established fundraising defaults at Funraisin had to stay as they were. The token contract and the matched-giving calculation were the parts I could change.
              </p>
              <p>
                My deepest production stack is PHP and Laravel, supported by Node.js and TypeScript for integration-heavy services. I also work across React, Vue, and server-rendered interfaces when a feature needs both backend and frontend changes.
              </p>
            </div>
          </div>
          <div className="grid self-start gap-px border border-border bg-border sm:grid-cols-2">
            {capabilities.map(([label, value]) => (
              <div key={label} className="bg-background p-5">
                <h3 className="font-heading text-lg font-semibold">{label}</h3>
                <p className="mt-2 leading-relaxed text-body">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="section-rule site-shell py-12 sm:py-16">
        <h2 className="font-heading text-title font-semibold">About me</h2>
        <div className="mt-5 max-w-[68ch] space-y-5 text-lg leading-relaxed text-body">
          <p>
            I care about clean code and good abstractions, but I would rather leave something understandable and appropriate to the codebase than add complexity to make it look clever.
          </p>
          <p>
            Backend is where I have stayed because the problems hold my attention longer: how data moves through a system, how services talk to each other, how business rules get represented, and what happens when something fails. I like taking a messy requirement and turning it into something predictable that the rest of the system can rely on.
          </p>
          <p>
            Since joining SoftwareSeni in 2021, my scope has grown. On MyChatLab in 2021 I was the junior engineer on an established team, raising issues for other people to pick up. At Leadplus I led solution planning for Realty+ and the Attachment Service, with other engineers reviewing the designs before implementation. On Funraisin I review the team&apos;s pull requests and carry release feedback back to the pod.
          </p>
          <p>
            Outside work, it is family, some gaming, and a homelab. The homelab is the least convincing example of not working, since it is still Linux servers, Docker containers, networking things together, and breaking something so I have to work out how to fix it.
          </p>
        </div>
      </section>

      <section className="section-rule bg-card">
        <div className="site-shell flex flex-wrap items-center justify-between gap-6 py-12">
        <h2 className="font-heading text-title font-semibold">Case studies for the assignments above</h2>
        <div className="flex gap-3">
          <Button asChild><Link href="/work">View work</Link></Button>
          <Button asChild variant="outline"><a href={`mailto:${profile.email}`}>Email me</a></Button>
        </div>
        </div>
      </section>
    </div>
  );
}
