import { CheckCircle2 } from "lucide-react";
import type { Approval } from "@/kit/data/types";
import { ButtonLink } from "@/kit/ui/Button";
import { Status } from "@/kit/ui/Status";
import { BASE } from "../../_lib/queue";

/** The empty queue: confirms the work is done, lists what was decided, and points back home. */
export function QueueClear({ decided, higher }: { decided: Approval[]; higher: number }) {
  return (
    <section aria-labelledby="clear-title" className="rounded-panel border border-line bg-surface px-6 py-12 text-center shadow-card sm:px-10">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-tint text-primary"><CheckCircle2 size={24} aria-hidden /></span>
      <h2 id="clear-title" className="mt-4 font-display text-h2 text-heading">Your queue is clear</h2>
      <p className="mx-auto mt-2 max-w-read text-copy text-body">
        {decided.length > 0
          ? `You decided ${decided.length} ${decided.length === 1 ? "item" : "items"}. Nothing else needs your decision.`
          : "Nothing needs your decision right now. New items appear here as they are submitted."}
      </p>

      {decided.length > 0 && (
        <ul className="mx-auto mt-6 max-w-read divide-y divide-line rounded-card border border-line text-left">
          {decided.map((a) => (
            <li key={a.id} className="flex items-center justify-between gap-4 px-4 py-3">
              <span className="min-w-0 truncate text-copy text-heading">{a.title}</span>
              <Status status={a.status} />
            </li>
          ))}
        </ul>
      )}

      {higher > 0 && (
        <p className="mt-6 text-copy text-muted">
          {higher} {higher === 1 ? "item waits" : "items wait"} on a higher approval tier. It comes back here if it needs you.
        </p>
      )}
      <div className="mt-8"><ButtonLink variant="secondary" href={`${BASE}/`}>Back to home</ButtonLink></div>
    </section>
  );
}
