import { ArrowRight } from "lucide-react";
import type { ApprovalSummary } from "./summary";

/** "Public liability £5m → £2m": the arrow and bold weight carry the change, colour only adds to it. */
export function ChangeText({ s }: { s: ApprovalSummary }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-x-1.5">
      <span>{s.what}: {s.from}</span>
      <ArrowRight size={14} aria-hidden className="text-muted" />
      <span className="sr-only">to</span>
      {/* AILA --focus green: 5.5:1 light, 8.7:1 dark (--primary is only 3.7:1 as text in dark). */}
      <strong className="font-bold text-focus">{s.to}</strong>
    </span>
  );
}
