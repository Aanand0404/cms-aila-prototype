"use client";
import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import { attentionHref, typeLabel, type AttentionItem } from "./attention";
import type { DashFilters } from "./filters";

export const TOP_N = 5;

/** Top five items, most urgent first, then a link to the full list. */
export function NeedsAttention({ items, filters }: { items: AttentionItem[]; filters: DashFilters }) {
  const top = items.slice(0, TOP_N);
  return (
    <section aria-labelledby="needs-attention">
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <h2 id="needs-attention" className="text-h3 font-semibold text-heading">Needs attention</h2>
        {items.length > 0 && (
          <Link href={attentionHref(undefined, { ...filters, tier: "all" })} className="inline-flex items-center gap-1 text-copy font-medium text-primary hover:underline">
            See all {items.length}<ArrowRight size={15} aria-hidden />
          </Link>
        )}
      </div>
      {top.length === 0 ? (
        <p className="flex items-center gap-2 border-t border-line py-4 text-copy text-muted">
          <CircleCheck size={18} aria-hidden className="text-success" /> Nothing needs your attention right now.
        </p>
      ) : (
        <ol className="divide-y divide-line border-y border-line">
          {top.map((i) => <AttentionRow key={i.id} item={i} />)}
        </ol>
      )}
    </section>
  );
}

export function AttentionRow({ item }: { item: AttentionItem }) {
  const late = item.daysLeft < 0;
  return (
    <li>
      <Link href={item.href} className="group flex flex-col gap-1 px-1 py-3 hover:bg-surface-2 sm:flex-row sm:items-center sm:gap-4">
        <span className="min-w-0 flex-1">
          <span className="block truncate text-copy font-medium text-heading group-hover:underline">{item.title}</span>
          <span className="block text-meta text-muted">
            <span className="font-medium text-body">{typeLabel(item.type)}</span>: {item.detail}
          </span>
        </span>
        <span className={`shrink-0 text-meta font-medium ${late ? "text-danger" : "text-body"}`}>{item.urgency}</span>
        <span className="shrink-0 text-meta font-medium text-primary">{item.action}<span className="sr-only">: {item.title}</span></span>
      </Link>
    </li>
  );
}
