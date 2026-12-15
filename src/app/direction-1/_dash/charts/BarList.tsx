"use client";
import { BAR_COLOUR } from "../colours";
import type { Datum } from "../metrics";
import { ChartLink } from "./ChartLink";
import { Tip, useTip } from "./useTip";

/** Horizontal bars: label in words, the bar, then the number. Each row links to its filtered list. */
export function BarList({ data, describe }: { data: Datum[]; describe: (d: Datum) => string }) {
  const { box, tip, api } = useTip();
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <div ref={box} className="relative">
      <ul className="divide-y divide-line border-y border-line">
        {data.map((d) => (
          <li key={d.key}>
            <ChartLink href={d.href} tip={api} tipText={describe(d)} label={`${describe(d)}. Open the list`}
              className="group grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 px-1 py-2 hover:bg-surface-2 sm:grid-cols-[11rem_1fr_auto]">
              <span className="text-copy text-body group-hover:text-heading">{d.label}</span>
              <span className="order-3 col-span-2 h-2.5 rounded-full bg-surface-2 sm:order-none sm:col-span-1">
                <span aria-hidden className="block h-full rounded-full" style={{ width: `${d.value ? Math.max(3, (d.value / max) * 100) : 0}%`, background: BAR_COLOUR }} />
              </span>
              <span className="w-6 text-right text-copy font-semibold tabular-nums text-heading">{d.value}</span>
            </ChartLink>
          </li>
        ))}
      </ul>
      <Tip tip={tip} />
    </div>
  );
}
