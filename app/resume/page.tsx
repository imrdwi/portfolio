import { ResumeDocument } from "@/components/shared/resume-document";
import { pageCopy } from "@/data/page-copy";
import { createMetadata } from "@/lib/metadata";
import { ogCards } from "@/lib/og-content";

export const metadata = createMetadata({
  title: "Resume",
  description: pageCopy.resume.meta,
  path: "/resume",
  card: ogCards.resume(),
});

export default function ResumePage() {
  return <ResumeDocument variant="general" />;
}
