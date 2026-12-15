"use client";
import { Eye } from "lucide-react";

export const PREVIEWS = [
  { id: "", label: "Live" },
  { id: "unread", label: "Unread" },
  { id: "read", label: "Read" },
  { id: "empty", label: "Empty" },
  { id: "loading", label: "Loading" },
  { id: "error", label: "Error" },
] as const;

/** Prototype-only control: shows each page state. Kept in the URL (?state=) so each state has a link. */
export function PreviewSwitch({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  return (
    <div role="group" aria-label="Preview state (prototype only)" className="flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-dashed border-line py-2.5 text-[13px]">
      <span className="inline-flex items-center gap-1.5 text-muted"><Eye size={14} aria-hidden /> Preview state <span className="sr-only">(prototype only)</span></span>
      <div className="flex flex-wrap gap-1">
        {PREVIEWS.map((p) => {
          const on = p.id === value;
          return (
            <button key={p.id || "live"} type="button" aria-pressed={on} onClick={() => onChange(p.id)}
              className={`min-h-[32px] rounded-ctl px-2.5 ${on ? "bg-forest font-semibold text-white" : "text-body hover:bg-surface-2"}`}>
              {p.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
