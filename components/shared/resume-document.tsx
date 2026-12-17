// The résumé document behind /resume and its unlisted backend and full-stack versions (data/resume.ts).
import { Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { experiences, type Assignment } from "@/data/experience";
import { SITE_URL, SITE_HOST } from "@/lib/site";

const relationshipLabel = { Employment: "Employment", Freelance: "Freelance", Venture: "Own studio" } as const;
import { profile } from "@/data/profile";
import { publicRepos } from "@/data/public-code";
import { resumeVersions, type ResumeVariant } from "@/data/resume";
import { stackGroups } from "@/data/stack";

export function ResumeDocument({ variant }: { variant: ResumeVariant }) {
  const version = resumeVersions[variant];
  const leading = version.leadingSkills.flatMap((label) => stackGroups.filter((group) => group.label === label));
  const skills = [...leading, ...stackGroups.filter((group) => !leading.includes(group))];
  // Own products sit in Experience with the jobs: it is the section readers trust, and the only place outside Skills
  // where NestJS, Next.js and Postgres would show where they were used. Each product's line names its stack.
  const productLine = (assignment: Assignment) =>
    (variant === "backend" ? assignment.resume?.backend : assignment.resume?.note) ?? assignment.summary;

  return (
    <div className="bg-card py-10 sm:py-16 print:bg-white print:py-0">
      <div className="no-print site-shell mb-6 flex flex-wrap justify-end gap-3">
        <Button asChild><a href={version.pdf} download={version.downloadName}>Download PDF <Download /></a></Button>
        <Button asChild variant="outline"><a href={`mailto:${profile.email}`}>Email me <Mail /></a></Button>
      </div>

      <article className="print-resume mx-auto max-w-5xl border border-border bg-background p-6 sm:p-10 lg:p-14 print:max-w-none print:border-0 print:p-0">
        {/* Single column so ATS text extraction reads it in order. The name comes first and the contact block is a
            plain div, not <header>: parsers take the first line as the name, and some drop header regions, which
            the tagged PDF keeps as such. */}
        <div className="resume-head border-b-2 border-foreground pb-8">
          <h1 className="font-heading text-5xl font-semibold leading-none sm:text-6xl">{profile.name}</h1>
          <p className="technical-label mt-3">{version.title}</p>
          <address className="resume-contact mt-4 flex flex-wrap gap-x-2 gap-y-1 text-sm not-italic">
            <span>{profile.location}</span>
            <span aria-hidden="true" className="text-muted-foreground">·</span>
            <span><a href={`mailto:${profile.email}`} className="text-signal">{profile.email}</a></span>
            <span aria-hidden="true" className="text-muted-foreground">·</span>
            <span><a href={SITE_URL}>{SITE_HOST}</a></span>
            <span aria-hidden="true" className="text-muted-foreground">·</span>
            <span><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/imrdwi<span className="sr-only"> (opens in a new tab)</span></a></span>
            <span aria-hidden="true" className="text-muted-foreground">·</span>
            <span><a href={profile.github} target="_blank" rel="noopener noreferrer">github.com/imrdwi<span className="sr-only"> (opens in a new tab)</span></a></span>
          </address>
          <p className="resume-engagement mt-1 text-sm">{profile.engagementSummary} · {profile.languages}</p>
          {/* A named Summary heading, like Experience and Skills, is one more section an ATS recognizes. */}
          <h2 className="technical-label mt-6">Summary</h2>
          <p className="mt-2 max-w-3xl text-lg leading-7 text-muted-foreground">{version.summary}</p>
        </div>

        <section className="border-t border-border py-8">
          <div className="grid gap-8 md:grid-cols-[12rem_1fr] print:grid-cols-1! print:gap-3">
            <h2 className="technical-label">Experience</h2>
            <div className="space-y-9">
              {experiences.map((entry) => (
                <article key={entry.organization}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-heading text-xl font-semibold">{entry.organization}</h3>
                    <p className="font-mono text-xs text-muted-foreground">{entry.period}</p>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-body">{entry.functionalScope} · {relationshipLabel[entry.relationship]}</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{entry.summary}</p>
                  {entry.assignments ? (
                    <ul className="mt-3 space-y-2 border-l border-border pl-4">
                      {entry.assignments.map((assignment) => (
                        <li key={assignment.name} className="text-sm leading-6">
                          {assignment.slug ? (
                            <a href={`${SITE_URL}/work/${assignment.slug}`} className="font-semibold">{assignment.name}</a>
                          ) : (
                            <span className="font-semibold">{assignment.name}</span>
                          )}
                          <span className="text-muted-foreground"> · {assignment.functionalScope} · {assignment.period}</span>
                          <span className="block text-muted-foreground">{entry.relationship === "Venture" ? productLine(assignment) : assignment.summary}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border py-8">
          <div className="grid gap-8 md:grid-cols-[12rem_1fr] print:grid-cols-1! print:gap-3">
            <h2 className="technical-label">Projects and public code</h2>
            <div>
              <ul className="resume-products space-y-1">
                {publicRepos.filter((repo) => repo.resumeNote).map((repo) => (
                  <li key={repo.name} className="text-sm leading-6">
                    <a href={repo.href} target="_blank" rel="noopener noreferrer" className="font-semibold">
                      {repo.href.replace("https://", "")}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    <span className="text-muted-foreground"> · {repo.resumeNote}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="border-t border-border py-8">
          <div className="grid gap-8 md:grid-cols-[12rem_1fr] print:grid-cols-1! print:gap-3">
            <h2 className="technical-label">Skills</h2>
            <dl className="space-y-3">
              {skills.map((group) => (
                <div key={group.label} className="grid gap-1 sm:grid-cols-[9rem_1fr]">
                  <dt className="font-semibold">{group.resumeLabel ?? group.label}</dt>
                  <dd className="text-muted-foreground">{group.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="border-t border-border pt-8">
          <div className="grid gap-8 md:grid-cols-[12rem_1fr] print:grid-cols-1! print:gap-3">
            <h2 className="technical-label">Education</h2>
            <p>
              <span className="font-heading text-xl font-semibold">Computer Science, Software Engineering</span>
              <span className="text-muted-foreground"> · Jenderal Soedirman University</span>
            </p>
          </div>
        </section>
      </article>


    </div>
  );
}
