"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FlaskConical } from "lucide-react";

/** Every screen shows that its data is sample data. */
export function SampleTag() {
  return <span className="inline-flex items-center gap-1 rounded-[5px] bg-warning-tint text-warning px-2 py-0.5 text-[11px] font-semibold"><FlaskConical size={12} aria-hidden />Sample data</span>;
}

export function Card({ title, action, children, className = "" }: { title?: React.ReactNode; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-[12px] border border-line bg-surface shadow-sm ${className}`}>
      {title && <div className="flex items-center gap-3 px-5 pt-4 pb-3"><h2 className="text-[16px] font-bold flex-1">{title}</h2>{action}</div>}
      <div className="px-5 pb-5">{children}</div>
    </section>
  );
}

/** URL-driven tabs (?tab=), so each tab has its own deep link and survives refresh. */
export function useTab(keys: string[]) {
  const t = useSearchParams().get("tab") ?? "";
  return keys.includes(t) ? t : keys[0];
}
export function Tabs({ tabs, active, base }: { tabs: { key: string; label: string; count?: number }[]; active: string; base: string }) {
  return (
    <div role="tablist" aria-label="Views" className="inline-flex flex-wrap gap-1 rounded-[10px] border border-line bg-surface-2 p-1 mb-5">
      {tabs.map((t) => (
        <Link key={t.key} role="tab" aria-selected={t.key === active} href={`${base}?tab=${t.key}`} replace scroll={false}
          className={`h-9 px-3.5 rounded-[7px] text-[14px] inline-flex items-center gap-2 ${t.key === active ? "bg-surface text-heading font-semibold shadow-sm border border-line" : "text-muted hover:text-heading"}`}>
          {t.label}{t.count !== undefined && <span className="text-[12px] rounded-full bg-tint text-primary px-1.5">{t.count}</span>}
        </Link>
      ))}
    </div>
  );
}

export function Facts({ items }: { items: [string, React.ReactNode][] }) {
  return (
    <dl className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-4">
      {items.map(([k, v]) => <div key={k}><dt className="text-[12px] text-muted">{k}</dt><dd className="text-[14px] text-heading mt-0.5 break-words">{v || "None"}</dd></div>)}
    </dl>
  );
}

export function Pager({ shown, total }: { shown: number; total: number }) {
  return <p className="mt-3 text-[13px] text-muted">Showing 1 to {shown} of {total} <span className="ml-2">Page 1 of 1</span></p>;
}
