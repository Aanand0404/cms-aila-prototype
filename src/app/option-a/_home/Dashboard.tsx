"use client";
import type { Tier } from "@/kit/data/types";
import type { AttentionItem, ExpiringContract } from "./data";
import { describeRange, filterContracts, inRange, matchesTier, RANGE_LABEL, TIERS } from "./filters";
import type { useHomeFilters } from "./useHomeFilters";
import { TierStrip } from "./TierStrip";
import { RangeChips } from "./RangeChips";
import { ExpiringTable } from "./ExpiringTable";
import { TierDonut } from "./charts/TierDonut";
import { WeekBars } from "./charts/WeekBars";
import { NeedsAttention } from "./NeedsAttention";

type Props = { today: string; contracts: ExpiringContract[]; attention: AttentionItem[]; filters: ReturnType<typeof useHomeFilters> };

/** Counts, expiring contracts, two interactive charts and the attention list. Every part follows the same tier and date filter. */
export function Dashboard({ today, contracts, attention, filters }: Props) {
  const { tier, setTier, range, setPreset, setCustom } = filters;
  const inDates = contracts.filter((c) => inRange(c.end, range));
  const counts = Object.fromEntries(TIERS.map((t) => [t, inDates.filter((c) => c.tier === t).length])) as Record<Tier, number>;
  const rows = filterContracts(contracts, tier, range);
  const attn = attention.filter((a) => matchesTier(a.tier, tier));
  const rangeLabel = range.key === "custom" ? "the chosen dates" : RANGE_LABEL[range.key];
  const tierText = tier === "All" ? "all tiers" : tier;

  return (
    <div className="@container min-w-0 space-y-8">
      <TierStrip counts={counts} value={tier} onChange={setTier} />
      <p className="sr-only" aria-live="polite">Showing {tierText}, {describeRange(range)}. {rows.length} contracts.</p>

      <section aria-labelledby="exp-h" className="space-y-5">
        <div>
          <h2 id="exp-h" className="text-[18px] font-semibold text-heading">Contracts expiring soon</h2>
          <p className="text-[13px] text-muted mt-0.5 mb-3">{rows.length} {rows.length===1?"contract":"contracts"}, {tierText}. {describeRange(range)}.</p>
          <RangeChips key={`${range.key}-${range.from}-${range.to}`} range={range} onPreset={setPreset} onCustom={setCustom} />
        </div>
        <div className="grid gap-8 @[680px]:grid-cols-2 pt-4 border-t border-line">
          <TierDonut counts={counts} tier={tier} onTier={setTier} rangeLabel={rangeLabel} />
          <WeekBars rows={contracts} today={today} tier={tier} range={range} onWeek={setCustom} />
        </div>
        <ExpiringTable rows={rows} caption={`Contracts expiring, ${tierText}, ${describeRange(range)}`} />
      </section>

      <NeedsAttention items={attn} total={attention.length} />
    </div>
  );
}
