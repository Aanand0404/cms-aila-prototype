"use client";
import { Check } from "lucide-react";
import type { Tier } from "@/kit/data/types";
import { TIERS, type TierFilter } from "./filters";
import { TIER_COLOUR } from "./charts/colours";

/** Compact tier filter for the whole page. Counts are contracts ending in the selected dates. */
export function TierStrip({ counts, value, onChange }: { counts: Record<Tier, number>; value: TierFilter; onChange: (t: TierFilter) => void }) {
  const total = TIERS.reduce((n, t) => n + counts[t], 0);
  const items: { key: TierFilter; n: number }[] = [...TIERS.map((t) => ({ key: t as TierFilter, n: counts[t] })), { key: "All", n: total }];
  return (
    <div role="group" aria-label="Filter the page by tier" className="grid grid-cols-2 sm:grid-cols-4 border-y border-line">
      {items.map(({ key, n }) => {
        const on = value === key;
        return (
          <button
            key={key}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(key)}
            className={`relative text-left px-3 py-2.5 border-l border-line first:border-l-0 max-sm:[&:nth-child(3)]:border-l-0 max-sm:[&:nth-child(n+3)]:border-t hover:bg-tint ${on ? "bg-tint" : ""}`}
          >
            {on && <span className="absolute inset-x-0 bottom-0 h-[3px] bg-primary" aria-hidden />}
            <span className="flex items-center gap-1.5 text-[13px] text-muted">
              {key !== "All" && <span className="w-2.5 h-2.5 rounded-[2px]" style={{ background: TIER_COLOUR[key] }} aria-hidden />}
              <span className={on ? "font-semibold text-heading" : ""}>{key === "All" ? "All tiers" : key}</span>
              {on && <Check size={14} className="text-primary ml-auto" aria-hidden />}
            </span>
            <span className="block text-[22px] font-bold text-heading leading-tight tabular-nums">{n}</span>
            <span className="block text-[12px] text-muted">ending</span>
          </button>
        );
      })}
    </div>
  );
}
