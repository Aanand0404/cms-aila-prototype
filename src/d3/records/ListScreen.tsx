"use client";
import { useState } from "react";
import { DataTable, type Column } from "@/kit/ui/DataTable";
import { EmptyState, ErrorState, SkeletonTable } from "@/kit/ui/States";
import { useMockLoad } from "@/kit/useMockLoad";
import { PageHead } from "../shell/PageHead";

export type Filter<T> = { id: string; label: string; test: (row: T) => boolean };

/**
 * A list screen: heading, a few view filters (not a second search: the palette is the one search),
 * then a table of key columns. Loading, empty and error states all work (?state= previews them).
 */
export function ListScreen<T extends { id: string }>({ title, sub, action, filters, rows, columns, hrefFor, emptyMessage }: {
  title: string; sub: string; action?: React.ReactNode; filters: Filter<T>[]; rows: T[]; columns: Column<T>[]; hrefFor: (row: T) => string; emptyMessage: string;
}) {
  const [active, setActive] = useState(filters[0].id);
  const { state, retry } = useMockLoad(500);
  const filter = filters.find((f) => f.id === active) ?? filters[0];
  const shown = state === "empty" ? [] : rows.filter(filter.test);

  return (
    <div className="mx-auto max-w-[1040px]">
      <PageHead title={title} sub={sub} action={action} />
      <div role="group" aria-label={`Show ${title.toLowerCase()}`} className="mb-4 flex flex-wrap gap-2">
        {filters.map((f) => {
          const count = rows.filter(f.test).length;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={f.id === active}
              onClick={() => setActive(f.id)}
              className={`rounded-full border px-3 py-1.5 text-copy ${f.id === active ? "border-primary bg-tint font-semibold text-heading" : "border-line text-body hover:border-primary/50"}`}
            >
              {f.label} <span className="text-muted">{count}</span>
            </button>
          );
        })}
      </div>
      {state === "loading" && <SkeletonTable rows={6} cols={columns.length} />}
      {state === "error" && <ErrorState onRetry={retry} />}
      {state !== "loading" && state !== "error" && (shown.length ? <DataTable rows={shown} columns={columns} hrefFor={hrefFor} label={title} /> : <EmptyState message={emptyMessage} />)}
    </div>
  );
}
