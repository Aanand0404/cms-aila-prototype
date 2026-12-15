"use client";
import { BAR_COLOUR } from "../colours";
import type { Datum } from "../metrics";
import { ChartLink } from "./ChartLink";
import { Tip, useTip } from "./useTip";

/** Vertical bars. Every bar shows its number above and its label below, and links to its filtered list. */
export function ColumnChart({ data, unit, describe }: { data: Datum[]; unit: string; describe: (d: Datum) => string }) {
  const { box, tip, api } = useTip();
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <div ref={box} className="relative">
      <ul className="flex h-48 items-stretch gap-1.5 border-b border-line" aria-label={`Bars, one per ${unit}`}>
        {data.map((d) => (
          <li key={d.key} className="flex min-w-0 flex-1">
            <ChartLink href={d.href} tip={api} tipText={describe(d)} label={`${describe(d)}. Open the list`}
              className="group flex w-full flex-col items-center justify-end gap-1 rounded-t-ctl px-0.5 hover:bg-surface-2">
              <span className="text-meta font-semibold tabular-nums text-heading">{d.value}</span>
              <span aria-hidden className="w-full max-w-12 rounded-t-[3px] group-hover:opacity-85"
                style={{ height: `${Math.max(2, (d.value / max) * 75)}%`, background: d.value ? BAR_COLOUR : "var(--border)" }} />
            </ChartLink>
          </li>
        ))}
      </ul>
      <ul aria-hidden className="mt-1.5 flex gap-1.5">
        {data.map((d) => <li key={d.key} className="min-w-0 flex-1 text-center text-[11px] leading-tight text-muted">{d.label}</li>)}
      </ul>
      <Tip tip={tip} />
    </div>
  );
}
