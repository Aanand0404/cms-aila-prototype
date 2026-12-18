"use client";
import Link from "next/link";
import { AlertOctagon, AlertTriangle, ArrowRight, Info, type LucideIcon } from "lucide-react";
import { A } from "../_components/nav";
import type { AttentionItem, Severity } from "./data";
import { relDays } from "./dates";

export const ATTENTION_CAP = 5;

const SEV: Record<Severity, { icon: LucideIcon; cls: string }> = {
  High: { icon: AlertOctagon, cls: "text-danger bg-danger-tint" },
  Medium: { icon: AlertTriangle, cls: "text-warning bg-warning-tint" },
  Low: { icon: Info, cls: "text-info bg-info-tint" },
};

/** Severity is always written as a word with an icon; colour is only a support. */
export function SeverityLabel({ severity }: { severity: Severity }) {
  const { icon: Icon, cls } = SEV[severity];
  return <span className={`inline-flex items-center gap-1 min-w-[82px] rounded-full px-2 py-0.5 text-[12px] font-semibold whitespace-nowrap ${cls}`}><Icon size={13} aria-hidden />{severity}<span className="sr-only"> severity</span></span>;
}

const due = (d: number) => (d < 0 ? `Overdue by ${-d} day${d === -1 ? "" : "s"}` : `Due ${relDays(d)}`);

export function AttentionRow({ item }: { item: AttentionItem }) {
  return (
    <li className="py-3 border-t border-line flex flex-wrap items-start gap-x-3 gap-y-2">
      <SeverityLabel severity={item.severity} />
      <div className="flex-1 min-w-[180px]">
        <p className="text-[14px] font-semibold text-heading">{item.title}</p>
        <p className="text-[13px] text-muted">{item.reason}. {due(item.daysLeft)}, {item.tier}.</p>
      </div>
      <Link href={`${A}/${item.href}`} className="inline-flex items-center gap-1 h-8 px-2.5 rounded-ctl border border-line text-[13px] font-semibold text-heading hover:bg-surface-2">
        {item.action}<span className="sr-only">: {item.title}</span><ArrowRight size={14} aria-hidden />
      </Link>
    </li>
  );
}

/** At most five items, most urgent first, with a See all link to the full list. */
export function NeedsAttention({ items, total }: { items: AttentionItem[]; total: number }) {
  return (
    <section aria-labelledby="attn-h" id="needs-attention" className="scroll-mt-6">
      <div className="flex items-baseline justify-between gap-3 mb-1">
        <h2 id="attn-h" className="text-[18px] font-semibold text-heading">Needs attention</h2>
        <Link href={`${A}/attention`} className="text-[13px] font-semibold text-primary hover:underline">See all {total}<span className="sr-only"> items that need attention</span></Link>
      </div>
      <p className="text-[13px] text-muted mb-2">Showing {Math.min(items.length, ATTENTION_CAP)} of {items.length} for this tier, most urgent first.</p>
      {items.length === 0
        ? <p className="py-4 text-[14px] text-muted border-t border-line">Nothing needs attention for this tier.</p>
        : <ul>{items.slice(0, ATTENTION_CAP).map((i) => <AttentionRow key={i.id} item={i} />)}</ul>}
    </section>
  );
}
