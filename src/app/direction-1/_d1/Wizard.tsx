"use client";
import { useEffect, useRef } from "react";
import { Check } from "lucide-react";
import { Button } from "@/kit/ui/Button";

/**
 * Step-by-step frame: numbered steps, one question per step, Back (quiet) and one primary button.
 * Focus moves to the step heading on every step so keyboard and screen reader users keep their place.
 */
export function Wizard({ steps, current, title, onBack, onNext, nextLabel, busy = false, children }: {
  steps: string[]; current: number; title: string; onBack: () => void; onNext: () => void;
  nextLabel?: string; busy?: boolean; children: React.ReactNode;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    heading.current?.focus();
  }, [current]);
  const last = current === steps.length - 1;

  return (
    <div className="mx-auto max-w-[760px]">
      <ol className="mb-8 flex flex-wrap items-center gap-x-2 gap-y-3" aria-label="Steps">
        {steps.map((s, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <li key={s} className="flex items-center gap-2" aria-current={active ? "step" : undefined}>
              <span className={`flex h-7 w-7 items-center justify-center rounded-full text-meta font-semibold ${active ? "bg-primary text-on-primary" : done ? "bg-tint text-primary" : "border border-line text-muted"}`}>
                {done ? <Check size={14} aria-label="Done" /> : i + 1}
              </span>
              <span className={`text-copy ${active ? "font-semibold text-heading" : "text-muted"}`}>{s}</span>
              {i < steps.length - 1 && <span aria-hidden className="mx-1 hidden h-px w-8 bg-line sm:block" />}
            </li>
          );
        })}
      </ol>
      <form
        className="card p-6 sm:p-8"
        noValidate
        onSubmit={(e) => { e.preventDefault(); onNext(); }}
      >
        <h2 ref={heading} tabIndex={-1} className="font-display text-h2 text-heading outline-none">{title}</h2>
        <p className="mt-1 text-meta text-muted">Step {current + 1} of {steps.length}</p>
        <div className="mt-6 space-y-5">{children}</div>
        <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-6">
          <Button type="button" variant="ghost" onClick={onBack}>{current === 0 ? "Cancel" : "Back"}</Button>
          <Button type="submit" disabled={busy}>{nextLabel ?? (last ? "Submit" : "Continue")}</Button>
        </div>
      </form>
    </div>
  );
}

/** Large radio cards for the first "what kind?" step. */
export function ChoiceCards<T extends string>({ name, legend, options, value, onChange, error }: {
  name: string; legend: string; options: { value: T; label: string; hint: string }[]; value: T | ""; onChange: (v: T) => void; error?: string;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-[13px] font-semibold text-heading">{legend}</legend>
      <div className="grid gap-3">
        {options.map((o) => (
          <label key={o.value} className={`flex cursor-pointer items-start gap-3 rounded-card border p-4 transition-colors ${value === o.value ? "border-primary bg-tint" : "border-line hover:bg-surface-2"}`}>
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="mt-1 accent-[var(--primary)]" />
            <span>
              <span className="block text-copy font-semibold text-heading">{o.label}</span>
              <span className="block text-meta text-muted">{o.hint}</span>
            </span>
          </label>
        ))}
      </div>
      {error && <p className="mt-2 text-[12px] text-danger">{error}</p>}
    </fieldset>
  );
}

/** Read-back table on the review step. */
export function ReviewList({ rows }: { rows: { label: string; value: React.ReactNode }[] }) {
  return (
    <dl className="divide-y divide-line rounded-card border border-line">
      {rows.map((r) => (
        <div key={r.label} className="grid gap-1 px-4 py-3 sm:grid-cols-[180px_1fr]">
          <dt className="text-meta text-muted">{r.label}</dt>
          <dd className="text-copy text-heading">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}
