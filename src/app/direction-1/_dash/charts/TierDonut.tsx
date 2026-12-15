"use client";
import { useRouter } from "next/navigation";
import type { Tier } from "@/kit/data/types";
import { TIER_COLOUR } from "../colours";
import type { TierFilter } from "../filters";
import type { Datum } from "../metrics";
import { ChartLink } from "./ChartLink";
import { Tip, useTip } from "./useTip";

const CX = 150, CY = 100, R = 62, IN = 38, LBL = 84;
const pt = (r: number, a: number) => [CX + r * Math.sin(a), CY - r * Math.cos(a)];

function arc(a0: number, a1: number): string {
  const end = Math.min(a1, a0 + Math.PI * 2 - 0.0001);
  const big = end - a0 > Math.PI ? 1 : 0;
  const [x0, y0] = pt(R, a0), [x1, y1] = pt(R, end), [x2, y2] = pt(IN, end), [x3, y3] = pt(IN, a0);
  return `M${x0} ${y0}A${R} ${R} 0 ${big} 1 ${x1} ${y1}L${x2} ${y2}A${IN} ${IN} 0 ${big} 0 ${x3} ${y3}Z`;
}

const pct = (v: number, total: number) => (total ? Math.round((v / total) * 100) : 0);
const say = (d: Datum, total: number) => `${d.label}: ${d.value} contracts (${pct(d.value, total)}%)`;

/** Donut of current contracts by tier, with a word-and-number label on every slice and a linked legend. */
export function TierDonut({ data, selected }: { data: Datum[]; selected: TierFilter }) {
  const router = useRouter();
  const { box, tip, api } = useTip();
  const total = data.reduce((n, d) => n + d.value, 0);
  let angle = 0;
  const slices = data.map((d) => {
    const a0 = angle;
    angle += total ? (d.value / total) * Math.PI * 2 : 0;
    return { d, a0, a1: angle, mid: (a0 + angle) / 2 };
  });
  const dim = (d: Datum) => selected !== "all" && selected !== d.key;

  return (
    <div ref={box} className="relative flex flex-col items-center gap-4 sm:flex-row sm:items-center">
      <svg viewBox="0 0 300 200" className="w-full max-w-[300px] shrink-0" aria-hidden>
        {slices.filter((s) => s.d.value > 0).map(({ d, a0, a1, mid }) => {
          const [lx, ly] = pt(LBL, mid);
          return (
            <g key={d.key} className="cursor-pointer" opacity={dim(d) ? 0.35 : 1}
              onClick={() => router.push(d.href)}
              onMouseEnter={(e) => api.show(e.currentTarget, say(d, total))} onMouseLeave={api.hide}>
              <path d={arc(a0, a1)} fill={TIER_COLOUR[d.key as Tier]} stroke="var(--surface)" strokeWidth={2} />
              <text x={lx} y={ly} textAnchor={lx >= CX ? "start" : "end"} dominantBaseline="middle" fontSize={12} fill="var(--text)">
                {d.label} {d.value}
              </text>
            </g>
          );
        })}
        <text x={CX} y={CY - 6} textAnchor="middle" fontSize={20} fontWeight={600} fill="var(--ink)">{total}</text>
        <text x={CX} y={CY + 13} textAnchor="middle" fontSize={11} fill="var(--muted)">contracts</text>
      </svg>
      <ul className="w-full min-w-0 divide-y divide-line border-y border-line sm:max-w-[14rem]">
        {data.map((d) => (
          <li key={d.key}>
            <ChartLink href={d.href} tip={api} tipText={say(d, total)} label={`${say(d, total)}. Open the ${d.label} contracts list`}
              className={`flex items-center gap-2 px-1 py-2 text-copy hover:bg-surface-2 ${dim(d) ? "text-muted" : "text-body"}`}>
              <span aria-hidden className="size-2.5 shrink-0 rounded-full" style={{ background: TIER_COLOUR[d.key as Tier] }} />
              <span className="flex-1">{d.label}{selected === d.key && <span className="text-meta text-muted"> (filtered)</span>}</span>
              <span className="tabular-nums font-semibold text-heading">{d.value}</span>
              <span className="w-10 text-right text-meta tabular-nums text-muted">{pct(d.value, total)}%</span>
            </ChartLink>
          </li>
        ))}
      </ul>
      <Tip tip={tip} />
    </div>
  );
}
