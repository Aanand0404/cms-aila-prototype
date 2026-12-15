"use client";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { history, LAST_VISIT } from "@/kit/data/history";
import { ukDate } from "@/kit/data/sample";
import { useLocal } from "../../_lib/local";
import { recordLink } from "../../_lib/records";
import { Redline } from "../Redline";

/** Every change made since the last visit, newest first, each shown as its redline. */
export function ChangeFeed({ forceEmpty = false }: { forceEmpty?: boolean }) {
  const reviewed = useLocal((s) => s.reviewed);
  const events = forceEmpty ? [] : history.filter((h) => h.when > LAST_VISIT && !reviewed[h.recordId]).sort((a, b) => b.when.localeCompare(a.when));

  if (!events.length)
    return <p className="rounded-card border border-line bg-surface px-5 py-6 text-copy text-muted">You have seen every change. New changes appear here.</p>;

  return (
    <ul className="divide-y divide-line rounded-card border border-line bg-surface">
      {events.map((h) => {
        const rec = recordLink(h.recordId);
        return (
          <li key={h.id}>
            <Link href={rec.href} className="group flex items-center gap-4 px-5 py-4 hover:bg-surface-2">
              <div className="min-w-0 flex-1">
                <p className="text-copy font-semibold text-heading">{rec.title}</p>
                {h.field && h.from && h.to ? (
                  <div className="mt-1 flex flex-wrap items-baseline gap-x-2 text-copy"><span className="text-muted">{h.field}:</span><Redline from={h.from} to={h.to} /></div>
                ) : (
                  <p className="mt-1 text-copy text-body">{h.what}</p>
                )}
                <p className="mt-1 text-meta text-muted">{h.who} · {ukDate(h.when.slice(0, 10))}</p>
              </div>
              <ChevronRight size={16} className="shrink-0 text-muted group-hover:text-heading" aria-hidden />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
