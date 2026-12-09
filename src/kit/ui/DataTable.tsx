"use client";
import { useRouter } from "next/navigation";
import { ChevronRight } from "lucide-react";

export type Column<T> = { key: string; header: string; render: (row: T) => React.ReactNode; className?: string; hideOnPhone?: boolean };

/** Key columns only. Whole row opens the record's own URL; in-context actions sit in the last cell. */
export function DataTable<T extends { id: string }>({ rows, columns, hrefFor, actions, label }: {
  rows: T[]; columns: Column<T>[]; hrefFor?: (row: T) => string; actions?: (row: T) => React.ReactNode; label: string;
}) {
  const router = useRouter();
  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-[13px]" aria-label={label}>
        <thead>
          <tr className="bg-surface-2 text-left">
            {columns.map((c) => (
              <th key={c.key} scope="col" className={`px-5 py-3 text-[11px] font-semibold uppercase tracking-wide text-muted ${c.hideOnPhone ? "hidden md:table-cell" : ""} ${c.className ?? ""}`}>{c.header}</th>
            ))}
            <th scope="col" className="w-[120px] px-3"><span className="sr-only">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.id}
              onClick={hrefFor ? () => router.push(hrefFor(row)) : undefined}
              className={`border-t border-line h-[58px] ${hrefFor ? "cursor-pointer hover:bg-tint/60" : ""}`}
            >
              {columns.map((c) => (
                <td key={c.key} className={`px-5 py-2 text-body ${c.hideOnPhone ? "hidden md:table-cell" : ""} ${c.className ?? ""}`}>{c.render(row)}</td>
              ))}
              <td className="px-3" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-end gap-1">
                  {actions?.(row)}
                  {hrefFor && (
                    <a href={hrefFor(row)} onClick={(e) => { e.preventDefault(); router.push(hrefFor(row)); }} aria-label="Open" title="Open" className="inline-flex w-9 h-9 items-center justify-center rounded-[6px] text-muted hover:bg-surface-2">
                      <ChevronRight size={18} aria-hidden />
                    </a>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
