"use client";
import { useId, useState } from "react";
import { BarChart3, Table2 } from "lucide-react";

export type ChartTable = { caption: string; headers: string[]; rows: (string | number)[][] };

/** Titled chart with a one-line summary and a "View as table" switch, so every value is readable without the picture. */
export function ChartFrame({ title, summary, table, children }: { title: string; summary: string; table: ChartTable; children: React.ReactNode }) {
  const [asTable, setAsTable] = useState(false);
  const id = useId();
  return (
    <section aria-labelledby={`${id}-t`} className="min-w-0">
      <div className="flex items-start justify-between gap-3 mb-1">
        <h3 id={`${id}-t`} className="text-[15px] font-semibold text-heading">{title}</h3>
        <button
          type="button"
          onClick={() => setAsTable((v) => !v)}
          aria-pressed={asTable}
          className="shrink-0 inline-flex items-center gap-1.5 h-8 px-2 rounded-ctl text-[13px] font-semibold text-primary hover:bg-tint"
        >
          {asTable ? <BarChart3 size={15} aria-hidden /> : <Table2 size={15} aria-hidden />}
          {asTable ? "View as chart" : "View as table"}
        </button>
      </div>
      <p className="text-[13px] text-muted mb-3">{summary}</p>
      {asTable ? (
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <caption className="sr-only">{table.caption}</caption>
            <thead><tr className="text-left text-muted">{table.headers.map((h) => <th key={h} scope="col" className="py-1.5 pr-3 font-semibold">{h}</th>)}</tr></thead>
            <tbody>{table.rows.map((r) => <tr key={String(r[0])} className="border-t border-line">{r.map((c, i) => i === 0 ? <th key={i} scope="row" className="py-1.5 pr-3 text-left font-normal">{c}</th> : <td key={i} className="py-1.5 pr-3 tabular-nums">{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      ) : children}
    </section>
  );
}
