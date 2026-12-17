"use client";
import { useState } from "react";
import { Check } from "lucide-react";
import type { Tier } from "@/kit/data/types";
import { TIERS, type TierFilter } from "../filters";
import { ChartFrame } from "./ChartFrame";
import { TIER_COLOUR } from "./colours";

const R = 54;
const C = 2 * Math.PI * R;

/** Contracts in the selected dates by tier. Click a slice or a legend button to filter the page; click again to clear. */
export function TierDonut({ counts, tier, onTier, rangeLabel }: { counts: Record<Tier, number>; tier: TierFilter; onTier: (t: TierFilter) => void; rangeLabel: string }) {
  const [hover, setHover] = useState<Tier | null>(null);
  const total = TIERS.reduce((n, t) => n + counts[t], 0);
  const pick = (t: Tier) => onTier(tier === t ? "All" : t);
  const pct = (t: Tier) => (total ? Math.round((counts[t] / total) * 100) : 0);
  const shown = hover ?? (tier === "All" ? null : tier);

  let start = 0;
  const slices = TIERS.map((t) => {
    const len = total ? (counts[t] / total) * C : 0;
    const s = { t, len, start };
    start += len;
    return s;
  });

  return (
    <ChartFrame
      title="Contracts by tier"
      summary={`${total} contracts end in ${rangeLabel.toLowerCase()}. Select a tier to filter the page.`}
      table={{ caption: `Contracts ending by tier, ${rangeLabel}`, headers: ["Tier", "Contracts", "Share"], rows: TIERS.map((t) => [t, counts[t], `${pct(t)}%`]) }}
    >
      <div className="flex flex-wrap items-center gap-6">
        <div className="relative w-[150px] h-[150px] shrink-0">
          <svg viewBox="0 0 150 150" className="w-full h-full -rotate-90" aria-hidden>
            <circle cx="75" cy="75" r={R} fill="none" stroke="var(--border)" strokeWidth="22" />
            {slices.filter((s) => s.len > 0).map((s) => (
              <circle
                key={s.t}
                cx="75" cy="75" r={R} fill="none"
                stroke={TIER_COLOUR[s.t]}
                strokeWidth={tier === s.t || hover === s.t ? 28 : 22}
                strokeDasharray={`${Math.max(s.len - 2, 0.5)} ${C}`}
                strokeDashoffset={-s.start}
                opacity={tier === "All" || tier === s.t ? 1 : 0.3}
                className="cursor-pointer transition-[stroke-width,opacity]"
                onMouseEnter={() => setHover(s.t)}
                onMouseLeave={() => setHover(null)}
                onClick={() => pick(s.t)}
              />
            ))}
          </svg>
          <div className="absolute inset-0 grid place-content-center text-center pointer-events-none" aria-hidden>
            <span className="text-[24px] font-bold text-heading leading-none tabular-nums">{shown ? counts[shown] : total}</span>
            <span className="text-[12px] text-muted mt-1">{shown ? `${shown}, ${pct(shown)}%` : "All tiers"}</span>
          </div>
        </div>
        <ul className="flex-1 min-w-[160px] space-y-1" aria-label="Filter by tier">
          {TIERS.map((t) => {
            const on = tier === t;
            return (
              <li key={t}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => pick(t)}
                  onMouseEnter={() => setHover(t)} onMouseLeave={() => setHover(null)}
                  onFocus={() => setHover(t)} onBlur={() => setHover(null)}
                  className={`w-full flex items-center gap-2.5 min-h-9 px-2 rounded-ctl text-left text-[14px] hover:bg-tint ${on ? "bg-tint font-semibold text-heading" : ""}`}
                >
                  <span className="w-3 h-3 rounded-[3px] shrink-0" style={{ background: TIER_COLOUR[t] }} aria-hidden />
                  <span className="flex-1">{t}<span className="sr-only"> tier. </span></span>
                  <span className="tabular-nums font-semibold text-heading">{counts[t]}</span>
                  <span className="w-10 text-right tabular-nums text-muted text-[13px]">{pct(t)}%</span>
                  <span className="sr-only">{counts[t]===1?" contract. ":" contracts. "}{on ? "Selected. Select again to show all tiers." : "Filter the page to this tier."}</span>
                  <Check size={15} aria-hidden className={on ? "text-primary" : "invisible"} />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </ChartFrame>
  );
}
