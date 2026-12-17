import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

// Without its own title a 404 shows the home page's in tabs and history. Next adds noindex itself.
export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist. The work archive, résumé, and contact details are one click away.",
  openGraph: { title: "Page not found | Rizki Kurniawan" },
  twitter: { title: "Page not found | Rizki Kurniawan" },
};

export default function NotFound() {
  return (
    <div className="site-shell grid min-h-[70svh] place-items-center py-16 text-center">
      <div>
        <h1 className="font-heading text-display font-semibold">404</h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">That page does not exist.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild><Link href="/work">View the work archive</Link></Button>
          <Button asChild variant="outline"><Link href="/resume">Resume</Link></Button>
          <Button asChild variant="outline"><Link href="/contact">Contact</Link></Button>
        </div>
      </div>
    </div>
  );
}
