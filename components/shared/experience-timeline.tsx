import Link from "next/link";
import { experienceAnchor, experiences } from "@/data/experience";

interface ExperienceTimelineProps {
  limit?: number;
}

// The stored relationship says what the arrangement was; the label says it from the reader's side, so an
// employer and a client I invoiced directly cannot be mistaken for each other.
const relationshipLabel = {
  Employment: "Employer",
  Freelance: "Freelance client",
  Venture: "Own products",
} as const;

export function ExperienceTimeline({ limit }: ExperienceTimelineProps) {
  const entries = limit ? experiences.slice(0, limit) : experiences;

  return (
    <div className="border-b border-border">
      {entries.map((experience) => (
        <article key={experience.organization} id={experienceAnchor(experience.organization)} className="grid border-t border-border py-7 md:grid-cols-[13rem_1fr] md:gap-8">
          <div>
            <p className={experience.relationship === "Employment" ? "technical-label" : "field-label"}>
              {relationshipLabel[experience.relationship]}
            </p>
            <p className="mt-2 font-mono text-xs text-muted-foreground">{experience.period}</p>
          </div>
          <div className="mt-4 md:mt-0">
            <h3 className="font-heading text-heading font-semibold">{experience.organization}</h3>
            <p className="mt-1 text-sm font-semibold text-body">{experience.functionalScope}</p>
            <p className="mt-3 max-w-[68ch] leading-relaxed text-body">{experience.summary}</p>
            {experience.rebuild ? (
              <p className="mt-2 text-sm text-muted-foreground">
                Rebuilt from scratch as open source, with no client code or data:{" "}
                <a href={experience.rebuild.href} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-foreground underline underline-offset-4 hover:text-signal">
                  {experience.rebuild.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            ) : null}

            {experience.assignments ? (
              <div className="mt-6">
                <p className="field-label">{experience.relationship === "Venture" ? "Products" : `Assignments through ${experience.organization}`}</p>
                <div className="mt-2 border-l border-border">
                {experience.assignments.map((assignment) => (
                  <div key={`${experience.organization}-${assignment.name}`} className="border-t border-border px-4 py-4 first:border-t-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-heading text-lg font-semibold">
                        {assignment.slug ? (
                          <Link href={`/work/${assignment.slug}`} className="underline decoration-border decoration-1 underline-offset-4 hover:text-signal hover:decoration-signal">
                            {assignment.name}
                          </Link>
                        ) : (
                          assignment.name
                        )}
                      </h4>
                      <span className="font-mono text-xs text-muted-foreground">{assignment.period}</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-foreground">{assignment.functionalScope}</p>
                    <p className="mt-2 max-w-[68ch] text-[0.9375rem] leading-relaxed text-body">{assignment.summary}</p>
                  </div>
                ))}
                </div>
              </div>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}
