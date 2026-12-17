"use client";

// A client component in the root segment loads on every page, so it uses plain elements with the Button styles
// written out: the shadcn Button would ship cva, Radix Slot and tailwind-merge to every visitor.
import { useEffect } from "react";
import Link from "next/link";
import { profile } from "@/data/profile";

const button =
  "inline-flex h-10 items-center justify-center gap-2 border px-4 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export default function ErrorPage({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="site-shell grid min-h-[70svh] place-items-center py-16 text-center">
      <div>
        <p className="technical-label text-destructive">Something went wrong</p>
        <h1 className="mt-4 font-heading text-5xl font-semibold">This page could not load.</h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
          Try again. If the problem continues, go to the work archive or email me at{" "}
          <a href={`mailto:${profile.email}`} className="text-signal underline underline-offset-4">{profile.email}</a>.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => retry()}
            className={`${button} border-primary bg-primary text-primary-foreground hover:border-signal-hover hover:bg-signal-hover`}
          >
            Try again
          </button>
          <Link href="/work" className={`${button} border-border-strong bg-background text-foreground hover:border-primary hover:text-primary`}>
            View the work archive
          </Link>
        </div>
      </div>
    </div>
  );
}
