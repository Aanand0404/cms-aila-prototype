"use client";
import { useEffect, useState } from "react";
import { Segmented } from "../_d1/Segmented";
import { customRangeError, RANGE_OPTIONS, TIERS, type DashFilters, type RangeKey, type TierFilter } from "./filters";
import { TODAY } from "@/kit/data/sample";
import { addMonths } from "./dates";

const input = "h-9 rounded-ctl border border-line bg-surface px-2.5 text-copy text-heading";

/** One filter bar for the expiring table and all four charts: range plus tier. */
export function FilterBar({ filters, update, summary }: { filters: DashFilters; update: (f: Partial<DashFilters>) => void; summary: string }) {
  const [from, setFrom] = useState(filters.from || TODAY);
  const [end, setEnd] = useState(filters.to || addMonths(TODAY, 1));
  useEffect(() => { if (filters.from) setFrom(filters.from); if (filters.to) setEnd(filters.to); }, [filters.from, filters.to]);
  const error = filters.range === "custom" ? customRangeError(from, end) : null;

  const pickRange = (range: RangeKey) => update(range === "custom" ? { range, from, to: end } : { range });
  const setDate = (which: "from" | "to", v: string) => {
    const f = which === "from" ? v : from;
    const t = which === "to" ? v : end;
    if (which === "from") setFrom(v); else setEnd(v);
    if (!customRangeError(f, t)) update({ range: "custom", from: f, to: t });
  };

  return (
    <div role="group" aria-labelledby="filter-bar-label" className="-mt-4 border-b border-line pb-4">
      <h2 id="filter-bar-label" className="sr-only">Filters for the expiring contracts table and the charts</h2>
      <div className="flex flex-wrap items-end gap-x-5 gap-y-3">
        <Segmented label="Date range" options={RANGE_OPTIONS} value={filters.range} onChange={pickRange} />
        {filters.range === "custom" && (
          <div className="flex flex-wrap items-end gap-3">
            <label className="flex flex-col gap-1 text-meta text-muted">
              From
              <input type="date" className={input} value={from} aria-invalid={!!error} aria-describedby={error ? "range-error" : undefined} onChange={(e) => setDate("from", e.target.value)} />
            </label>
            <label className="flex flex-col gap-1 text-meta text-muted">
              To
              <input type="date" className={input} value={end} min={from} aria-invalid={!!error} aria-describedby={error ? "range-error" : undefined} onChange={(e) => setDate("to", e.target.value)} />
            </label>
          </div>
        )}
        <label className="flex flex-col gap-1 text-meta text-muted">
          Tier
          <select className={input} value={filters.tier} onChange={(e) => update({ tier: e.target.value as TierFilter })}>
            <option value="all">All tiers</option>
            {TIERS.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </label>
      </div>
      {error && <p id="range-error" role="alert" className="mt-2 text-meta text-danger">{error} Showing the next 3 months until it is fixed.</p>}
      <p className="mt-2 text-meta text-muted" aria-live="polite">{summary}</p>
    </div>
  );
}
