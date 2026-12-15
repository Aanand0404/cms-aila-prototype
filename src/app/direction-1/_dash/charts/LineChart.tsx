"use client";
import { SERIES_COLOUR } from "../colours";
import type { Datum, LineSeries } from "../metrics";
import { ChartLink } from "./ChartLink";
import { Tip, useTip } from "./useTip";

const DASH = ["", "6 4"];
const x = (i: number, n: number) => (n === 1 ? 50 : 6 + (i * 88) / (n - 1));
const y = (v: number, max: number) => 88 - (v / max) * 72;

/** Marker shape per series (circle, square) so the lines differ by more than colour. */
function Marker({ i }: { i: number }) {
  return <span aria-hidden className={`block size-2.5 border-2 bg-surface ${i ? "rounded-[1px]" : "rounded-full"}`} style={{ borderColor: SERIES_COLOUR[i] }} />;
}

/** Line chart: solid line with circles and dashed line with squares, every point labelled and linked. */
export function LineChart({ series, describe }: { series: LineSeries[]; describe: (s: LineSeries, d: Datum) => string }) {
  const { box, tip, api } = useTip();
  const n = series[0]?.data.length ?? 0;
  const max = Math.max(1, ...series.flatMap((s) => s.data.map((d) => d.value)));
  return (
    <div>
      <ul className="mb-2 flex flex-wrap gap-x-5 gap-y-1 text-meta text-body">
        {series.map((s, i) => (
          <li key={s.name} className="inline-flex items-center gap-2">
            <svg width="28" height="10" aria-hidden><line x1="0" y1="5" x2="28" y2="5" stroke={SERIES_COLOUR[i]} strokeWidth="2" strokeDasharray={DASH[i]} /></svg>
            <Marker i={i} />{s.name} ({i ? "dashed line, squares" : "solid line, circles"})
          </li>
        ))}
      </ul>
      <div ref={box} className="relative h-48 border-b border-line">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
          {series.map((s, i) => (
            <polyline key={s.name} fill="none" stroke={SERIES_COLOUR[i]} strokeWidth="2" strokeDasharray={DASH[i]} vectorEffect="non-scaling-stroke"
              points={s.data.map((d, j) => `${x(j, n)},${y(d.value, max)}`).join(" ")} />
          ))}
        </svg>
        {series.map((s, i) => s.data.map((d, j) => (
          <ChartLink key={`${s.name}-${d.key}`} href={d.href} tip={api} tipText={describe(s, d)} label={`${describe(s, d)}. Open the list`}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-ctl p-1 hover:bg-surface-2"
            style={{ left: `${x(j, n)}%`, top: `${y(d.value, max)}%` }}>
            <span aria-hidden className={`absolute left-1/2 -translate-x-1/2 text-[11px] font-semibold tabular-nums text-heading ${i ? "top-full" : "bottom-full"}`}>{d.value}</span>
            <Marker i={i} />
          </ChartLink>
        )))}
        <Tip tip={tip} />
      </div>
      <div aria-hidden className="relative mt-1.5 h-4">
        {series[0]?.data.map((d, j) => (
          <span key={d.key} className="absolute -translate-x-1/2 whitespace-nowrap text-[11px] text-muted" style={{ left: `${x(j, n)}%` }}>{d.label}</span>
        ))}
      </div>
    </div>
  );
}
