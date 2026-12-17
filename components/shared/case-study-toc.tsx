"use client";

/**
 * "On this page" navigation for a case study, in two forms that share the active-section tracking:
 * - CaseStudyTocAside: a sticky list beside the text from 1024px up.
 * - CaseStudyTocBar: below 1024px, a bar that sticks under the site header, names the current section,
 *   and opens the list over the page. It must be a direct child of the element that holds the whole
 *   article body, or sticky positioning ends where its parent does.
 * The active entry is the last heading that has scrolled under the header. Headings inside the closed
 * full story have no layout box, so they are skipped until it opens; clicking one opens it (FullStory).
 */
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

export type TocItem = { id: string; label: string; children?: TocItem[] };

function flatten(items: TocItem[]): TocItem[] {
  return items.flatMap((item) => [item, ...flatten(item.children ?? [])]);
}

function useActiveId(items: TocItem[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const ids = flatten(items).map((item) => item.id);
    let frame = 0;
    const update = () => {
      frame = 0;
      // Below the header, and below the bar on smaller screens.
      const line = window.innerWidth < 1024 ? 150 : 120;
      let current: string | null = null;
      for (const id of ids) {
        const element = document.getElementById(id);
        // offsetParent is null while the element sits in a closed <details>.
        if (!element || element.offsetParent === null) continue;
        if (element.getBoundingClientRect().top < line) current = id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("toggle", schedule, true);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("toggle", schedule, true);
    };
  }, [items]);

  return active;
}

function TocList({
  items,
  active,
  nested = false,
  onNavigate,
}: {
  items: TocItem[];
  active: string | null;
  nested?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <ul className={nested ? "mt-1 grid gap-0.5 border-l border-border pl-3" : "grid gap-0.5"}>
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            onClick={onNavigate}
            aria-current={active === item.id ? "location" : undefined}
            className={`block py-1.5 leading-snug transition-colors hover:text-signal aria-[current=location]:font-semibold aria-[current=location]:text-signal max-lg:flex max-lg:min-h-11 max-lg:items-center ${
              nested ? "text-[0.8125rem] text-muted-foreground" : "text-sm text-body"
            }`}
          >
            {item.label}
          </a>
          {item.children?.length ? (
            <TocList items={item.children} active={active} nested onNavigate={onNavigate} />
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export function CaseStudyTocAside({ items }: { items: TocItem[] }) {
  const active = useActiveId(items);

  return (
    <nav aria-label="On this page" className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto">
      <p className="field-label">On this page</p>
      <div className="mt-3 border-t border-border pt-3">
        <TocList items={items} active={active} />
      </div>
    </nav>
  );
}

export function CaseStudyTocBar({ items }: { items: TocItem[] }) {
  const active = useActiveId(items);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const current = flatten(items).find((item) => item.id === active)?.label;

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // Closing unmounts the list; keep focus from falling back to <body>.
      const focusInside = ref.current?.contains(document.activeElement);
      setOpen(false);
      if (focusInside) buttonRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      // An open list covers the page under it, so close it once keyboard focus moves past it.
      onBlur={(event) => {
        if (open && !event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
      className="toc-bar no-print sticky top-16 z-40 -mx-4 border-b border-border bg-background/95 px-4 backdrop-blur sm:-mx-6 sm:px-6 lg:hidden"
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="toc-bar-list"
        onClick={() => setOpen((value) => !value)}
        className="flex min-h-12 w-full items-center gap-2 text-left text-sm hover:text-signal"
      >
        <span className="shrink-0 font-semibold">On this page</span>
        {current ? (
          <span className="min-w-0 truncate text-muted-foreground">
            <span aria-hidden="true">· </span>
            {current}
          </span>
        ) : null}
        <ChevronDown
          aria-hidden="true"
          className={`ml-auto size-4 shrink-0 text-signal transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open ? (
        <nav
          id="toc-bar-list"
          aria-label="On this page"
          className="absolute inset-x-0 top-full max-h-[70dvh] overflow-y-auto border-b border-border bg-background px-4 pb-4 sm:px-6"
        >
          <TocList items={items} active={active} onNavigate={() => setOpen(false)} />
        </nav>
      ) : null}
    </div>
  );
}
