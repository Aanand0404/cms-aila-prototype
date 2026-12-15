import Link from "next/link";

/** Light underline tabs for Approvals only; the shared Tabs component stays as it is for other screens. */
export function ApprovalTabs({ tabs, active, base }: { tabs: { key: string; label: string; count: number }[]; active: string; base: string }) {
  return (
    <div role="tablist" aria-label="Approvals views" className="flex gap-7 border-b border-line">
      {tabs.map((t) => {
        const on = t.key === active;
        return (
          <Link key={t.key} role="tab" aria-selected={on} href={`${base}?tab=${t.key}`} replace scroll={false}
            className={`-mb-px inline-flex items-center gap-2 border-b-2 pb-3 pt-1 text-[14px] rounded-t-sm ${on ? "border-primary text-heading font-semibold" : "border-transparent text-muted hover:text-heading"}`}>
            {t.label}<span className="text-[13px] font-normal text-muted">{t.count}</span>
          </Link>
        );
      })}
    </div>
  );
}
