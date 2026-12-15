"use client";
import Link from "next/link";
import type { Tier } from "@/kit/data/types";
import { TIER_COLOUR } from "./colours";
import type { Datum } from "./metrics";

/** One slim line of current-contract counts per tier. Each count opens the filtered contracts list. */
export function TierStrip({ data }: { data: Datum[] }) {
  const total = data.reduce((n, d) => n + d.value, 0);
  return (
    <section aria-labelledby="tier-strip" className="border-y border-line py-2.5">
      <ul className="flex flex-wrap items-center gap-x-1 gap-y-1">
        <li className="mr-3">
          <h2 id="tier-strip" className="text-meta uppercase tracking-[0.08em] text-muted">
            Current contracts <span className="normal-case tracking-normal">({total})</span>
          </h2>
        </li>
        {data.map((d, i) => (
          <li key={d.key} className={`flex items-center ${i ? "sm:border-l sm:border-line sm:pl-1" : ""}`}>
            <Link
              href={d.href}
              className="group inline-flex items-baseline gap-2 rounded-ctl px-3 py-1.5 hover:bg-surface-2"
            >
              <span aria-hidden className="size-2.5 self-center rounded-full" style={{ background: TIER_COLOUR[d.key as Tier] }} />
              <span className="text-copy text-body group-hover:text-heading">{d.label}</span>
              <span className="font-display text-h3 font-semibold tabular-nums text-heading underline-offset-4 group-hover:underline">{d.value}</span>
              <span className="sr-only">current contracts, open list</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
