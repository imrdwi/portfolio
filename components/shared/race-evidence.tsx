/**
 * The home hero's evidence figure: the Funraisin raffle race, drawn as the sale records it left behind.
 *
 * Every square is one sale record from the manual replay in content/work/funraisin.mdx (21 concurrent
 * webhook requests for one purchase), so the picture is the result, not decoration. Keep the counts in
 * step with that story if it changes.
 */
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";

const REQUESTS = 21;

function Records({ filled, tone }: { filled: number; tone: "constraint" | "signal" }) {
  const fill = tone === "constraint" ? "bg-constraint border-constraint" : "bg-signal border-signal";

  return (
    <div aria-hidden="true" className="grid max-w-[22rem] grid-cols-[repeat(21,minmax(0,1fr))] gap-[3px]">
      {Array.from({ length: REQUESTS }, (_, index) => (
        <span
          key={index}
          style={{ "--i": index } as CSSProperties}
          className={`record-arrive aspect-square border ${index < filled ? fill : "border-border-strong bg-transparent"}`}
        />
      ))}
    </div>
  );
}

function Row({
  label,
  mechanism,
  count,
  tone,
}: {
  label: string;
  mechanism: string;
  count: number;
  tone: "constraint" | "signal";
}) {
  const text = tone === "constraint" ? "text-constraint" : "text-signal";

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-6 gap-y-3 py-5">
      <div className="min-w-0">
        <p className="field-label">{label}</p>
        <p className="mt-1 text-sm text-body">{mechanism}</p>
        <div className="mt-3">
          <Records filled={count} tone={tone} />
        </div>
      </div>
      <p className="text-right">
        <span className={`block font-heading text-5xl font-semibold leading-none tabular-nums ${text}`}>{count}</span>
        <span className="mt-1 block font-mono text-xs text-muted-foreground">
          sale {count === 1 ? "record" : "records"}
        </span>
      </p>
    </div>
  );
}

export function RaceEvidence() {
  return (
    <figure className="border border-border bg-card" aria-labelledby="race-evidence-title">
      <div className="border-b border-border px-6 py-5 sm:px-7">
        <p className="field-label">Funraisin · raffle payments</p>
        <p id="race-evidence-title" className="mt-2 font-heading text-2xl font-semibold leading-tight">
          {REQUESTS} concurrent webhook requests for one purchase
        </p>
      </div>
      <div className="divide-y divide-border px-6 sm:px-7">
        <Row label="Before" mechanism="A fixed delay, and every request created a sale" count={REQUESTS} tone="constraint" />
        <Row label="After" mechanism="Each request claims the staged record; only the winner inserts" count={1} tone="signal" />
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-border px-6 py-4 sm:px-7">
        <span className="text-sm text-muted-foreground">A manual replay of a PayPal webhook, not a load test.</span>
        <Link
          href="/work/funraisin#story-two-raffle-requests-creating-the-same-sale"
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-signal underline decoration-1 underline-offset-4 hover:decoration-2"
        >
          How I fixed it <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </figcaption>
    </figure>
  );
}
