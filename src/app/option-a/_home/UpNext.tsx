"use client";
import { useState } from "react";
import { Clock } from "lucide-react";
import type { UpNextTask } from "./data";

/** Today's tasks with times. Ticking a task marks it done for this session. */
export function UpNext({ tasks }: { tasks: UpNextTask[] }) {
  const [done, setDone] = useState<Set<string>>(new Set());
  const toggle = (id: string) => setDone((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  return (
    <section aria-labelledby="next-h">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="next-h" className="text-[18px] font-semibold text-heading">Up next</h2>
        <p className="text-[13px] text-muted" aria-live="polite">{done.size} of {tasks.length} done</p>
      </div>
      <p className="mt-0.5 mb-2 text-[13px] text-muted">Today&apos;s tasks</p>
      <ul>
        {tasks.map((t) => {
          const on = done.has(t.id);
          return (
            <li key={t.id} className="border-t border-line">
              <label className="flex items-start gap-3 py-2.5 cursor-pointer">
                <input type="checkbox" checked={on} onChange={() => toggle(t.id)} className="mt-0.5 h-[18px] w-[18px] shrink-0 accent-[var(--primary)]" />
                <span className="flex-1 min-w-0">
                  <span className={`block text-[14px] font-semibold ${on ? "line-through text-muted" : "text-heading"}`}>{t.title}</span>
                  <span className="block text-[13px] text-muted">{t.meta}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[13px] text-muted tabular-nums whitespace-nowrap"><Clock size={13} aria-hidden />{t.time}</span>
              </label>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
