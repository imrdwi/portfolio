import * as React from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  level?: "h1" | "h2";
}

export function SectionHeading({ eyebrow, title, description, level = "h2" }: SectionHeadingProps) {
  const Heading = level;

  return (
    <div className="max-w-4xl">
      {eyebrow ? <p className="technical-label">{eyebrow}</p> : null}
      <Heading
        className={`font-heading font-semibold ${level === "h1" ? "text-display" : "text-title"}${eyebrow ? " mt-3" : ""}`}
      >
        {title}
      </Heading>
      {description ? (
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-body">{description}</p>
      ) : null}
    </div>
  );
}
