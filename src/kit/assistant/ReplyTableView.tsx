import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReplyTable } from "./answers";

/** An Ask AILA answer as a compact table: one row per item, each with the action that deals with it. */
export function ReplyTableView({ table, onNavigate }: { table: ReplyTable; onNavigate: () => void }) {
  return (
    <div className="mt-3 overflow-x-auto rounded-ctl border border-line bg-surface">
      <table className="w-full text-left text-[13px]">
        <caption className="px-3 pt-2 text-left text-meta font-semibold text-muted">{table.caption}</caption>
        <thead>
          <tr className="text-meta text-muted">
            {table.columns.map((c) => <th key={c} scope="col" className="px-3 py-2 font-medium">{c}</th>)}
            <th scope="col" className="px-3 py-2 font-medium"><span className="sr-only">Action</span></th>
          </tr>
        </thead>
        <tbody>
          {table.rows.map((r) => (
            <tr key={r.href + r.cells[0]} className="border-t border-line align-top">
              {r.cells.map((c, i) => <td key={i} className={`px-3 py-2 ${i === 0 ? "font-medium text-heading" : "whitespace-nowrap text-body"}`}>{c}</td>)}
              <td className="px-3 py-2 text-right">
                <Link href={r.href} onClick={onNavigate} className="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-primary underline-offset-4 hover:underline" aria-label={`${r.action}: ${r.cells[0]}`}>
                  {r.action} <ArrowRight size={13} aria-hidden />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
