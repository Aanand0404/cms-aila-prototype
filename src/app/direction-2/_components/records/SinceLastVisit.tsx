"use client";
import { CheckCircle2, Eye } from "lucide-react";
import { changedSinceLastVisit } from "@/kit/data/history";
import { ukDate } from "@/kit/data/sample";
import { Button } from "@/kit/ui/Button";
import { useToast } from "@/kit/ui/Toast";
import { markReviewed, useLocal } from "../../_lib/local";
import { Redline } from "../Redline";

/** The record's first block: only what changed since the last visit, with one action to acknowledge it. */
export function SinceLastVisit({ id }: { id: string }) {
  const reviewed = useLocal((s) => !!s.reviewed[id]);
  const toast = useToast();
  const events = changedSinceLastVisit(id);

  if (reviewed || !events.length)
    return (
      <section aria-label="Since your last visit" className="flex items-center gap-3 rounded-panel border border-line bg-surface px-6 py-5">
        <CheckCircle2 size={20} className="shrink-0 text-primary" aria-hidden />
        <p className="text-copy text-body">{reviewed ? "Up to date. You reviewed the latest changes." : "Up to date. Nothing changed since your last visit on 30/11/2026."}</p>
      </section>
    );

  return (
    <section aria-labelledby="since" className="rounded-panel border border-line bg-surface shadow-card">
      <div className="px-6 pt-6 sm:px-8">
        <h2 id="since" className="text-h3 font-semibold text-heading">{events.length} {events.length === 1 ? "change" : "changes"} since your last visit</h2>
        <ul className="mt-4 divide-y divide-line">
          {events.map((h) => (
            <li key={h.id} className="py-4">
              {h.field && h.from && h.to ? (
                <div className="flex flex-wrap items-baseline gap-x-3"><span className="text-copy font-semibold text-heading">{h.field}</span><Redline from={h.from} to={h.to} className="text-h3" /></div>
              ) : (
                <p className="text-copy font-semibold text-heading">{h.what}</p>
              )}
              <p className="mt-1 text-meta text-muted">{h.field ? `${h.what} · ` : ""}{h.who} · {ukDate(h.when.slice(0, 10))}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-line px-6 py-4 sm:px-8">
        <Button icon={Eye} onClick={() => { markReviewed(id); toast.success("Marked as reviewed."); }}>Mark as reviewed</Button>
      </div>
    </section>
  );
}
