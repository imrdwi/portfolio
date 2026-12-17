"use client";

// Shown only when the root layout itself fails, so it renders its own document. It imports the site's stylesheet
// for the look, and keeps the one thing a visitor needs: a way to reach me.
import "./globals.css";
import { profile } from "@/data/profile";

export default function GlobalError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <html lang="en">
      <body className="grid min-h-screen place-items-center bg-background px-4 text-center text-foreground">
        <title>Something went wrong | Rizki Kurniawan</title>
        <main>
          <h1 className="text-4xl font-semibold">This site could not load.</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
            Try again, or email me at{" "}
            <a href={`mailto:${profile.email}`} className="text-signal underline underline-offset-4">{profile.email}</a>.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => retry()}
              className="inline-flex h-10 items-center border border-primary bg-primary px-4 text-sm font-semibold text-primary-foreground"
            >
              Try again
            </button>
            {/* A full page load, not next/link: the router may be what failed. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/work" className="inline-flex h-10 items-center border border-border-strong px-4 text-sm font-semibold">
              View the work archive
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
