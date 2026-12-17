"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Menu, X } from "lucide-react";
import * as React from "react";
import { profile } from "@/data/profile";
import { RkMonogram } from "./rk-monogram";
import { ThemeToggle } from "./theme-toggle";

const navigation = [
  { name: "Work", href: "/work" },
  { name: "Experience", href: "/experience" },
  { name: "Stack", href: "/stack" },
  { name: "Resume", href: "/resume" },
  { name: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const toggleRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (!open) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      // Closing unmounts the menu; keep focus from falling back to <body>.
      const focusInMenu = document.getElementById("mobile-navigation")?.contains(document.activeElement);
      setOpen(false);
      if (focusInMenu) toggleRef.current?.focus();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <header className="no-print sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <nav className="site-shell flex h-16 items-center justify-between" aria-label="Primary navigation">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          aria-label="Rizki Kurniawan, home"
          className="group flex items-center text-foreground transition-colors hover:text-signal"
        >
          <RkMonogram />
        </Link>

        <div className="flex items-center gap-2">
          <ul className="hidden items-center lg:flex">
            {navigation.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    // The current page is underlined as well as teal: color alone fails WCAG 1.4.1.
                    className="flex h-11 items-center px-3 text-sm font-semibold text-muted-foreground transition-colors hover:text-signal aria-[current=page]:text-signal aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
          {/* Below 768px the address doesn't fit, so a short Email link keeps contact on the first screen. */}
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex h-11 items-center border border-border-strong px-3 text-sm font-semibold text-foreground transition-colors hover:border-signal hover:text-signal md:hidden"
          >
            Email
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="hidden h-11 items-center border border-border-strong px-3 text-sm font-semibold text-foreground transition-colors hover:border-signal hover:text-signal md:inline-flex"
          >
            {profile.email}
          </a>
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex size-11 touch-manipulation items-center justify-center border border-border-strong text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div id="mobile-navigation" className="border-t border-border bg-background lg:hidden">
          <ul className="site-shell divide-y divide-border py-2">
            {navigation.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className="group flex min-h-12 items-center justify-between py-3 font-heading text-lg font-semibold aria-[current=page]:text-signal"
                  >
                    <span className="group-aria-[current=page]:underline group-aria-[current=page]:decoration-2 group-aria-[current=page]:underline-offset-8">
                      {item.name}
                    </span>
                    <span aria-hidden="true">/</span>
                  </Link>
                </li>
              );
            })}
            <li>
              <a href={`mailto:${profile.email}`} className="flex min-h-12 items-center gap-2 py-3 font-semibold text-signal">
                <Mail className="size-4" aria-hidden="true" />
                {profile.email}
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
