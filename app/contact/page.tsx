import Link from "next/link";
import { ArrowRight, ExternalLink, Mail } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { profile } from "@/data/profile";
import { pageCopy } from "@/data/page-copy";
import { createMetadata } from "@/lib/metadata";
import { ogCards } from "@/lib/og-content";

export const metadata = createMetadata({
  title: "Contact",
  description: pageCopy.contact.meta,
  path: "/contact",
  card: ogCards.contact(),
});

export default function ContactPage() {
  return (
    <div className="site-shell grid min-h-[calc(100svh-4rem)] gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:py-24">
      <SectionHeading
        level="h1"
        title={pageCopy.contact.title}
        description={pageCopy.contact.description}
      />
      <div className="border-b border-border">
        <div className="flex items-center gap-4 border-t border-border">
          <a href={`mailto:${profile.email}`} className="group flex min-w-0 flex-1 items-center justify-between gap-4 py-7 hover:text-signal">
            <span className="min-w-0">
              <span className="field-label">Email</span>
              <span className="mt-2 block break-all font-heading text-2xl font-semibold">{profile.email}</span>
            </span>
            <Mail className="size-6 shrink-0" aria-hidden="true" />
          </a>
        </div>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 border-t border-border py-7 hover:text-signal">
          <span>
            <span className="field-label">LinkedIn</span>
            <span className="mt-2 block font-heading text-2xl font-semibold">in/imrdwi</span>
            <span className="sr-only">opens in a new tab</span>
          </span>
          <ExternalLink className="size-6" aria-hidden="true" />
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 border-t border-border py-7 hover:text-signal">
          <span>
            <span className="field-label">GitHub</span>
            <span className="mt-2 block font-heading text-2xl font-semibold">imrdwi</span>
            <span className="sr-only">opens in a new tab</span>
          </span>
          <ExternalLink className="size-6" aria-hidden="true" />
        </a>
        <Link href="/resume" className="group flex items-center justify-between gap-4 border-t border-border py-7 hover:text-signal">
          <span>
            <span className="field-label">Resume</span>
            <span className="mt-2 block font-heading text-2xl font-semibold">Read it here, or download the PDF</span>
          </span>
          <ArrowRight className="size-6" aria-hidden="true" />
        </Link>
        <div className="border-t border-border py-7">
          <p className="field-label">Availability</p>
          <p className="mt-2 leading-7 text-muted-foreground">{profile.availability}</p>
        </div>
        {profile.engagementDetails.map(([label, value]) => (
          <div key={label} className="border-t border-border py-7">
            <p className="field-label">{label}</p>
            <p className="mt-2 leading-7 text-muted-foreground">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
