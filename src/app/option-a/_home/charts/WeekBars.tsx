"use client";
import { useState } from "react";
import type { Tier } from "@/kit/data/types";
import type { ExpiringContract } from "../data";
import { addDays, shortDate, startOfWeek } from "../dates";
import { matchesTier, TIERS, type Range, type TierFilter } from "../filters";
import { ChartFrame } from "./ChartFrame";
import { TIER_COLOUR } from "./colours";

const WEEKS = 12;
type Week = { start: string; end: string; byTier: Record<Tier, number>; total: number; inRange: boolean };

function buildWeeks(rows: ExpiringContract[], today: string, tier: TierFilter, range: Range): Week[] {
  const first = startOfWeek(today);
  return Array.from({ length: WEEKS }, (_, i) => {
    const start = addDays(first, i * 7);
    const end = addDays(start, 6);
    const byTier = { Bronze: 0, Silver: 0, Platinum: 0 } as Record<Tier, number>;
    rows.forEach((r) => { if (r.end >= start && r.end <= end && r.end >= today && matchesTier(r.tier, tier)) byTier[r.tier] += 1; });
    const total = TIERS.reduce((n, t) => n + byTier[t], 0);
    return { start, end, byTier, total, inRange: end >= range.from && start <= range.to };
  });
}

const breakdown = (w: Week) => TIERS.filter((t) => w.byTier[t]).map((t) => `${w.byTier[t]} ${t}`).join(", ") || "none";

/** Contracts ending in each of the next 12 weeks, stacked by tier. Click (or Enter/Space on) a week to filter the table to it. */
export function WeekBars({ rows, today, tier, range, onWeek }: { rows: ExpiringContract[]; today: string; tier: TierFilter; range: Range; onWeek: (from: string, to: string) => void }) {
  const [hover, setHover] = useState<number | null>(null);
  const weeks = buildWeeks(rows, today, tier, range);
  const max = Math.max(1, ...weeks.map((w) => w.total));
  const total = weeks.reduce((n, w) => n + w.total, 0);
  const peak = weeks.reduce((a, b) => (b.total > a.total ? b : a), weeks[0]);
  const tierText = tier === "All" ? "all tiers" : tier;

  return (
    <ChartFrame
      title="Expiring by week"
      summary={`${total} contracts (${tierText}) end in the next 12 weeks. Busiest: week of ${shortDate(peak.start)} with ${peak.total}. Select a week to filter.`}
      table={{ caption: `Contracts ending per week, ${tierText}`, headers: ["Week starting", "Contracts", ...TIERS], rows: weeks.map((w) => [shortDate(w.start), w.total, ...TIERS.map((t) => w.byTier[t])]) }}
    >
      <div className="relative">
        {hover !== null && (
          <div role="status" className="absolute -top-1 left-1/2 -translate-x-1/2 -translate-y-full z-10 whitespace-nowrap rounded-ctl bg-heading text-surface px-2.5 py-1.5 text-[12px] shadow-[var(--elev-raised)]">
            Week of {shortDate(weeks[hover].start)}: {weeks[hover].total} ({breakdown(weeks[hover])})
          </div>
        )}
        <ol className="flex items-end gap-1 h-[168px] border-b border-line" aria-label="Weeks">
          {weeks.map((w, i) => (
            <li key={w.start} className="flex-1 min-w-0 h-full">
              <button
                type="button"
                onClick={() => onWeek(w.start < today ? today : w.start, w.end)}
                onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(i)} onBlur={() => setHover(null)}
                onKeyDown={(e) => { if (e.key === "Escape") setHover(null); }}
                aria-label={`Week of ${shortDate(w.start)}: ${w.total} ${w.total===1?"contract":"contracts"} (${breakdown(w)}). ${w.inRange ? "In" : "Outside"} the selected dates. Filter to this week.`}
                className="group w-full h-full flex flex-col justify-end items-center rounded-t-[4px] hover:bg-tint"
              >
                <span className={`text-[11px] tabular-nums mb-0.5 ${w.inRange ? "font-semibold text-heading" : "text-muted"}`} aria-hidden>{w.total || ""}</span>
                <span className={`w-full max-w-[26px] flex flex-col-reverse rounded-t-[3px] overflow-hidden ${w.inRange ? "" : "opacity-35"}`} style={{ height: `${(w.total / max) * 130}px` }} aria-hidden>
                  {TIERS.map((t) => w.byTier[t] > 0 && <span key={t} style={{ height: `${(w.byTier[t] / w.total) * 100}%`, background: TIER_COLOUR[t] }} className="block border-t border-surface first:border-t-0" />)}
                </span>
              </button>
            </li>
          ))}
        </ol>
        <ol className="flex gap-1 mt-1" aria-hidden>
          {weeks.map((w, i) => <li key={w.start} className={`flex-1 min-w-0 flex justify-center text-[11px] text-muted whitespace-nowrap ${i % 2 ? "invisible" : ""}`}>{shortDate(w.start)}</li>)}
        </ol>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-muted" aria-hidden>
          {TIERS.map((t) => <span key={t} className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-[2px]" style={{ background: TIER_COLOUR[t] }} />{t}</span>)}
          <span>Faded bars are outside the selected dates</span>
        </p>
      </div>
    </ChartFrame>
  );
}
