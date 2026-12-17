import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="no-print border-t border-border bg-card">
      <div className="site-shell grid gap-8 py-10 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="field-label">Direct channel</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={`mailto:${profile.email}`}
              className="font-heading text-2xl font-semibold text-foreground underline decoration-signal decoration-2 underline-offset-4 hover:text-signal"
            >
              {profile.email}
            </a>
          </div>
          <p className="mt-2 max-w-lg text-sm text-muted-foreground">
            Open to remote senior software, backend, or full-stack roles.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-1 text-sm font-semibold [&>a]:inline-flex [&>a]:min-h-11 [&>a]:items-center">
          <Link href="/work" className="hover:text-signal">Work</Link>
          <Link href="/experience" className="hover:text-signal">Experience</Link>
          <Link href="/stack" className="hover:text-signal">Stack</Link>
          <Link href="/resume" className="hover:text-signal">Resume</Link>
          <Link href="/contact" className="hover:text-signal">Contact</Link>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-signal">
            LinkedIn <ExternalLink className="ml-1 inline size-3.5" aria-hidden="true" /> <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-signal">
            GitHub <ExternalLink className="ml-1 inline size-3.5" aria-hidden="true" /> <span className="sr-only">(opens in a new tab)</span>
          </a>
        </nav>
      </div>
      <div className="border-t border-border">
        <div className="site-shell flex flex-wrap justify-between gap-2 py-4 font-mono text-xs text-muted-foreground">
          <span>Yogyakarta, Indonesia</span>
          <span>© {new Date().getFullYear()} Rizki Kurniawan</span>
        </div>
      </div>
    </footer>
  );
}
