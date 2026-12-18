"use client";
import { useState } from "react";
import { CalendarRange, Check } from "lucide-react";
import { Button } from "@/kit/ui/Button";
import { RANGE_LABEL, rangeError, type Range, type RangeKey } from "./filters";

const KEYS: RangeKey[] = ["week", "month", "quarter", "custom"];

/** Date window chips. Custom reveals two labelled date fields with inline validation. */
export function RangeChips({ range, onPreset, onCustom }: { range: Range; onPreset: (k: Exclude<RangeKey, "custom">) => void; onCustom: (from: string, to: string) => void }) {
  const [open, setOpen] = useState(range.key === "custom");
  const [from, setFrom] = useState(range.from);
  const [to, setTo] = useState(range.to);
  const [error, setError] = useState<string | null>(null);
  const showCustom = open || range.key === "custom";

  const choose = (k: RangeKey) => {
    if (k === "custom") { setOpen(true); setFrom(range.from); setTo(range.to); return; }
    setOpen(false); setError(null); onPreset(k);
  };
  const apply = (e: React.FormEvent) => {
    e.preventDefault();
    const err = rangeError(from, to);
    setError(err);
    if (!err) onCustom(from, to);
  };

  return (
    <div>
      <div role="group" aria-label="Contracts ending" className="flex flex-wrap gap-2">
        {KEYS.map((k) => {
          const on = k === "custom" ? showCustom : range.key === k && !showCustom;
          return (
            <button
              key={k}
              type="button"
              aria-pressed={on}
              onClick={() => choose(k)}
              className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-full border text-[13px] ${on ? "border-primary bg-tint text-heading font-semibold" : "border-line text-body hover:bg-surface-2"}`}
            >
              {on && <Check size={14} aria-hidden />}
              {k === "custom" && !on && <CalendarRange size={14} aria-hidden />}
              {RANGE_LABEL[k]}
            </button>
          );
        })}
      </div>
      {showCustom && (
        <form onSubmit={apply} noValidate className="mt-3 flex flex-wrap items-end gap-3">
          <label className="text-[13px] font-semibold text-heading">From
            <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} aria-invalid={!!error} aria-describedby={error ? "range-err" : undefined}
              className="mt-1 block h-9 rounded-ctl border border-line bg-surface px-2 font-normal text-body" />
          </label>
          <label className="text-[13px] font-semibold text-heading">To
            <input type="date" value={to} onChange={(e) => setTo(e.target.value)} aria-invalid={!!error} aria-describedby={error ? "range-err" : undefined}
              className="mt-1 block h-9 rounded-ctl border border-line bg-surface px-2 font-normal text-body" />
          </label>
          <Button type="submit" variant="secondary">Apply dates</Button>
          {error && <p id="range-err" role="alert" className="basis-full text-[13px] text-danger">{error}</p>}
        </form>
      )}
    </div>
  );
}
