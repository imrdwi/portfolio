import type { Metadata, Viewport } from "next";
import { Barlow_Semi_Condensed, IBM_Plex_Mono } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { SITE_URL, SITE_HOST } from "@/lib/site";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { profile } from "@/data/profile";
import { ogImage } from "@/lib/metadata";
import { ogCards } from "@/lib/og-content";
import { allTechnologies } from "@/data/stack";

// Static files, not Google's variable font: Chrome prints a variable font to
// PDF as Type 3, which older ATS parsers misread.
const sourceSans = localFont({
  variable: "--font-source-sans",
  src: [
    { path: "./fonts/source-sans-3-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/source-sans-3-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  display: "swap",
});

const barlow = Barlow_Semi_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  // Only the weights a page renders: each one is a preloaded file on every page.
  weight: ["600"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

// Browser chrome follows the page background (--background in globals.css). It follows the system theme, since the
// meta tag can't see a theme picked with the toggle.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f6f5" },
    { media: "(prefers-color-scheme: dark)", color: "#0d141a" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: profile.siteTitle,
    template: "%s | Rizki Kurniawan",
  },
  description: profile.seoDescription,
  keywords: [
    "Senior Software Engineer",
    "Software Engineer",
    "Senior Backend Engineer",
    "Backend Engineer",
    "Full-stack Engineer",
    "Web Engineer",
    "Node.js",
    "TypeScript",
    "PHP",
    "Laravel",
    "API Development",
    "System Integration",
    "Data Synchronization",
    "Microservices",
    "Remote Software Engineer",
    "Next.js",
    "React",
  ],
  authors: [{ name: "Rizki Kurniawan" }],
  creator: "Rizki Kurniawan",
  openGraph: {
    title: profile.siteTitle,
    description: profile.seoDescription,
    type: "website",
    locale: "en_US",
    siteName: "Rizki Kurniawan",
    images: [ogImage("/", ogCards.home())],
  },
  twitter: {
    card: "summary_large_image",
    title: profile.siteTitle,
    description: profile.seoDescription,
    images: [ogImage("/", ogCards.home())],
  },
  // No robots block: index/follow is the default, and an explicit one would
  // sit beside the noindex Next injects on 404s.
  manifest: "/site.webmanifest",
  appleWebApp: {
    title: SITE_HOST,
  },
  icons: {
    icon: [
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      {
        url: "/apple-touch-icon.png",
        type: "image/png",
        sizes: "180x180",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: "Rizki Kurniawan",
    alternateName: [...profile.alternateNames, "imrdwi"],
    jobTitle: "Senior Software Engineer",
    description: profile.seoDescription,
    url: SITE_URL,
    email: `mailto:${profile.email}`,
    // Both current entries on /experience: the employer, and my own studio alongside it.
    worksFor: [
      { "@type": "Organization", name: "SoftwareSeni", url: "https://www.softwareseni.com" },
      { "@type": "Organization", name: "ortu.dev", url: "https://ortu.dev" },
    ],
    sameAs: ["https://linkedin.com/in/imrdwi", "https://github.com/imrdwi"],
    knowsAbout: allTechnologies,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Jenderal Soedirman University",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Yogyakarta",
      addressCountry: "ID",
    },
  };

  return (
    <html
      lang="en"
      className={`${sourceSans.variable} ${barlow.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <ThemeProvider>
          <a
            href="#main-content"
            className="no-print fixed left-4 top-3 z-[100] -translate-y-20 bg-primary px-4 py-2 font-semibold text-primary-foreground transition-transform focus:translate-y-0"
          >
            Skip to main content
          </a>
          <SiteHeader />
          <main id="main-content" className="flex-1" tabIndex={-1}>{children}</main>
          <SiteFooter />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
