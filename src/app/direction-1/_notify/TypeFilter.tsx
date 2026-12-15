"use client";
import { TYPES } from "./format";
import type { NoteType } from "./types";

/** Single-choice type filter as toggle chips, each with its count in the current tab. */
export function TypeFilter({ value, counts, onChange }: { value: NoteType | null; counts: Record<string, number>; onChange: (t: NoteType | null) => void }) {
  const chip = (on: boolean) =>
    `inline-flex min-h-[32px] items-center gap-1.5 rounded-full border px-3 text-[13px] ${on ? "border-primary bg-tint font-semibold text-primary" : "border-line text-body hover:border-primary"}`;
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  return (
    <div role="group" aria-label="Filter by type" className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-[13px] text-muted">Type</span>
      <button type="button" aria-pressed={value === null} onClick={() => onChange(null)} className={chip(value === null)}>All types <span className="text-muted">{total}</span></button>
      {TYPES.map(({ id, label, icon: Icon }) => (
        <button key={id} type="button" aria-pressed={value === id} onClick={() => onChange(value === id ? null : id)} className={chip(value === id)}>
          <Icon size={14} aria-hidden /> {label} <span className="text-muted">{counts[id] ?? 0}</span>
        </button>
      ))}
    </div>
  );
}
