"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

/** "Sample data" is shown once, in the prototype bar; page headers no longer repeat it. */
export function SampleTag() {
  return null;
}

export function Card({ title, action, children, className = "" }: { title?: React.ReactNode; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    // Calm Inbox (Direction 1): no box, no fill. Sections are separated by spacing and a thin top divider.
    <section className={`border-t border-line pt-4 pb-2 ${className}`}>
      {title && <div className="flex items-center gap-3 pb-3"><h2 className="text-[16px] font-bold flex-1">{title}</h2>{action}</div>}
      <div>{children}</div>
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
    <div role="tablist" aria-label="Views" className="flex flex-wrap gap-6 border-b border-line mb-6">
      {tabs.map((t) => (
        <Link key={t.key} role="tab" aria-selected={t.key === active} href={`${base}?tab=${t.key}`} replace scroll={false}
          className={`h-10 -mb-px border-b-2 text-[14px] inline-flex items-center gap-2 ${t.key === active ? "border-primary text-heading font-semibold" : "border-transparent text-muted hover:text-heading"}`}>
          {t.label}{t.count !== undefined && <span className="text-[13px] text-muted font-normal">{t.count}</span>}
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
  return <p className="mt-3 text-[13px] text-muted">{shown} of {total}</p>;
}
