// Unlisted résumé versions for applications: /resume/backend and /resume/full-stack. Kept out of search and the sitemap;
// the site links only to /resume.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResumeDocument } from "@/components/shared/resume-document";
import { resumeVersions, unlistedResumeVariants } from "@/data/resume";
import { createMetadata, ogImage } from "@/lib/metadata";
import { ogCards } from "@/lib/og-content";

type ResumeVariantPageProps = { params: Promise<{ variant: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return unlistedResumeVariants.map((variant) => ({ variant }));
}

function variantOf(value: string) {
  return (unlistedResumeVariants as readonly string[]).includes(value) ? (value as (typeof unlistedResumeVariants)[number]) : null;
}

export async function generateMetadata({ params }: ResumeVariantPageProps): Promise<Metadata> {
  const variant = variantOf((await params).variant);
  if (!variant) return {};
  const version = resumeVersions[variant];
  // These links go into applications, so the share preview should be the résumé, not the home card. They reuse
  // the /resume card, and stay out of search.
  const metadata = createMetadata({ title: `Resume, ${version.title}`, description: version.meta, path: `/resume/${variant}` });
  const images = [ogImage("/resume", ogCards.resume())];
  return {
    ...metadata,
    alternates: undefined,
    robots: { index: false, follow: true },
    openGraph: { ...metadata.openGraph, images },
    twitter: { ...metadata.twitter, images },
  };
}

export default async function ResumeVariantPage({ params }: ResumeVariantPageProps) {
  const variant = variantOf((await params).variant);
  if (!variant) notFound();
  return <ResumeDocument variant={variant} />;
}
