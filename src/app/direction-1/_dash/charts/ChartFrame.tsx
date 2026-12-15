"use client";
import { useId, useState } from "react";
import { BarChart3, Table2 } from "lucide-react";
import Link from "next/link";

/** A table cell; give it an href to make it open the matching filtered list. */
export type Cell = string | number | { text: string | number; href: string };
export type ChartTable = { columns: string[]; rows: Cell[][] };
const text = (c: Cell) => (typeof c === "object" ? c.text : c);
const CellBody = ({ c }: { c: Cell }) => (typeof c === "object" ? <Link href={c.href} className="text-primary underline-offset-2 hover:underline">{c.text}</Link> : <>{c}</>);

/** Title, one-line caption, a "View as table" toggle and either the chart or its table. No box around it. */
export function ChartFrame({ title, caption, table, children }: { title: string; caption: string; table: ChartTable; children: React.ReactNode }) {
  const id = useId();
  const [asTable, setAsTable] = useState(false);
  return (
    <section aria-labelledby={`${id}-t`} className="flex min-w-0 flex-col gap-3 py-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 id={`${id}-t`} className="text-copy font-semibold text-heading">{title}</h3>
          <p id={`${id}-c`} className="text-meta text-muted">{caption}</p>
        </div>
        <button
          type="button"
          aria-pressed={asTable}
          onClick={() => setAsTable((v) => !v)}
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-ctl border border-line px-2.5 text-meta font-medium text-heading hover:bg-surface-2"
        >
          {asTable ? <BarChart3 size={14} aria-hidden /> : <Table2 size={14} aria-hidden />}
          {asTable ? "View as chart" : "View as table"}<span className="sr-only">: {title}</span>
        </button>
      </div>
      {asTable ? <DataTable title={title} table={table} /> : <div aria-describedby={`${id}-c`}>{children}</div>}
    </section>
  );
}

function DataTable({ title, table }: { title: string; table: ChartTable }) {
  return (
    <table className="w-full border-y border-line">
      <caption className="sr-only">{title}</caption>
      <thead className="border-b border-line">
        <tr>{table.columns.map((c, i) => <th key={c} scope="col" className={`px-2 py-1.5 text-meta font-medium text-muted ${i ? "text-right" : "text-left"}`}>{c}</th>)}</tr>
      </thead>
      <tbody className="divide-y divide-line">
        {table.rows.map((r) => (
          <tr key={String(text(r[0]))}>
            {r.map((c, i) => i === 0
              ? <th key={i} scope="row" className="px-2 py-1.5 text-left text-copy font-normal text-heading"><CellBody c={c} /></th>
              : <td key={i} className="px-2 py-1.5 text-right text-copy tabular-nums text-heading"><CellBody c={c} /></td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
