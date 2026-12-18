"use client";
import { Columns2, LayoutDashboard, Newspaper, type LucideIcon } from "lucide-react";
import { VIEW_MODES, type ViewMode } from "./useViewMode";

const ICON: Record<ViewMode, LucideIcon> = { brief: Newspaper, dashboard: LayoutDashboard, both: Columns2 };

/** Segmented control: Brief, Dashboard, Both. Pressed state is shown by fill, weight and aria-pressed. */
export function ViewToggle({ value, onChange }: { value: ViewMode; onChange: (m: ViewMode) => void }) {
  return (
    <div role="group" aria-label="Home page view" className="inline-flex rounded-ctl border border-line bg-surface p-0.5">
      {VIEW_MODES.map(({ key, label }) => {
        const on = value === key;
        const Icon = ICON[key];
        return (
          <button
            key={key}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(key)}
            className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-[6px] text-[13px] ${on ? "bg-tint text-heading font-semibold shadow-[inset_0_0_0_1px_var(--primary)]" : "text-muted hover:text-heading hover:bg-surface-2"}`}
          >
            <Icon size={15} aria-hidden />
            {label}
          </button>
        );
      })}
    </div>
  );
}
