/**
 * One row in a work list. Featured rows answer three questions in labelled rows: what the system is
 * (summary), what I did (intervention) and what changed (evidence), then the stack. Compact rows keep
 * to the title and the evidence line, so a long archive does not repeat the same labels on every row.
 * Every row's text comes from data/projects.ts; nothing here adds a claim.
 */
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { StackBadge } from "@/components/shared/stack-badge";

interface ProjectCardProps {
  project: Project;
  headingLevel?: "h2" | "h3";
  variant?: "default" | "featured" | "compact";
}

export function ProjectCard({ project, headingLevel = "h3", variant = "default" }: ProjectCardProps) {
  const Heading = headingLevel;
  const isFeatured = variant === "featured";
  const isCompact = variant === "compact";

  const padding = isFeatured ? "py-8 sm:px-4" : isCompact ? "py-5 sm:px-4" : "py-7 sm:px-4";
  // Almost everything is in production, so only the exceptions are worth a label.
  const meta = [project.status === "Production" ? null : project.status, project.period]
    .filter(Boolean)
    .join(" · ");
  const stack = project.stack.slice(0, 6).map((item) => <StackBadge key={item}>{item}</StackBadge>);

  return (
    <article className="group border-t border-border transition-colors focus-within:bg-card hover:bg-card">
      <Link
        href={`/work/${project.slug}`}
        className={`grid gap-5 sm:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)_auto] sm:items-start ${padding}`}
      >
        <div>
          <p className="font-mono text-xs text-muted-foreground">{meta}</p>
          <Heading
            className={`mt-2 font-heading font-semibold group-hover:text-signal ${
              isFeatured ? "text-title" : "text-heading"
            }`}
          >
            {project.title}
          </Heading>
          <p className="mt-1.5 text-sm text-muted-foreground">{project.organization} · {project.role}</p>
          {isFeatured && <div className="mt-4 hidden flex-wrap gap-2 sm:flex">{stack}</div>}
        </div>
        {isFeatured ? (
          <div className="max-w-[68ch]">
            <dl className="grid gap-4">
              {/* Hidden on phones: the case study opens with the same summary, and three rows made each card
                  over a screen tall. */}
              <div className="hidden sm:block">
                <dt className="field-label">The system</dt>
                <dd className="mt-1 leading-relaxed text-body">{project.summary}</dd>
              </div>
              <div>
                <dt className="field-label">My contribution</dt>
                <dd className="mt-1 leading-relaxed text-body">{project.intervention}</dd>
              </div>
              <div>
                <dt className="field-label">Outcome</dt>
                <dd className="mt-1 font-medium leading-relaxed text-foreground">{project.evidence}</dd>
              </div>
            </dl>
            {/* On phones the stack sits under the outcome, after the reason to care. */}
            <div className="mt-4 flex flex-wrap gap-2 sm:hidden">{stack}</div>
          </div>
        ) : (
          <div>
            {!isCompact && <p className="max-w-[68ch] leading-relaxed text-body">{project.intervention}</p>}
            <p className={`max-w-[68ch] leading-relaxed ${isCompact ? "text-body" : "mt-3 text-foreground"}`}>
              {project.evidence}
            </p>
          </div>
        )}
        {isCompact ? (
          <ArrowRight
            className="hidden size-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-signal sm:block"
            aria-hidden="true"
          />
        ) : (
          <span className="flex items-center gap-1.5 whitespace-nowrap font-semibold text-signal">
            Read the case study
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
        )}
      </Link>
    </article>
  );
}
