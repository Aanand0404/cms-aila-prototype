"use client";
import { useRef } from "react";

export type Tab = { id: string; label: string; count: number };

/** Accessible tabs: arrow keys, Home and End move between tabs; the panel is labelled by the active tab. */
export function Tabs({ tabs, active, onChange, panelId }: { tabs: Tab[]; active: string; onChange: (id: string) => void; panelId: string }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const move = (i: number) => {
    const n = (i + tabs.length) % tabs.length;
    onChange(tabs[n].id);
    refs.current[n]?.focus();
  };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const keys: Record<string, number> = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
    if (e.key in keys) { e.preventDefault(); move(keys[e.key]); }
  };
  return (
    <div role="tablist" aria-label="Notification views" className="flex gap-6 border-b border-line">
      {tabs.map((t, i) => {
        const on = t.id === active;
        return (
          <button key={t.id} ref={(el) => { refs.current[i] = el; }} type="button" role="tab" id={`tab-${t.id}`}
            aria-selected={on} aria-controls={panelId} tabIndex={on ? 0 : -1}
            onClick={() => onChange(t.id)} onKeyDown={(e) => onKey(e, i)}
            className={`-mb-px inline-flex min-h-[44px] items-center gap-2 border-b-2 px-0.5 text-sm font-semibold ${on ? "border-primary text-primary" : "border-transparent text-muted hover:text-heading"}`}>
            {t.label}
            <span className={`rounded-full px-1.5 text-[12px] ${on ? "bg-tint text-primary" : "bg-surface-2 text-muted"}`}>{t.count}</span>
          </button>
        );
      })}
    </div>
  );
}
