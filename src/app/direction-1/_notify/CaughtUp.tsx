import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { to } from "../_d1/href";

/** Empty state for a tab with nothing to show. */
export function CaughtUp({ message }: { message: string }) {
  return (
    <div role="status" className="flex flex-col items-center px-4 py-14 text-center">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-tint text-primary" aria-hidden><CheckCircle2 size={24} /></span>
      <h2 className="mt-4 text-[17px] font-semibold text-heading">You&apos;re all caught up</h2>
      <p className="mt-1 max-w-[420px] text-sm text-muted">{message}</p>
      <Link href={to()} className="mt-4 text-sm font-semibold text-primary hover:underline">Back to dashboard</Link>
    </div>
  );
}
