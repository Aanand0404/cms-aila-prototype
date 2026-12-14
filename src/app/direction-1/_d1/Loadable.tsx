"use client";
import type { LucideIcon } from "lucide-react";
import { useMockLoad } from "@/kit/useMockLoad";
import { Skeleton, EmptyState, ErrorState } from "@/kit/ui/States";

/** Wraps a list in the shared loading, empty and error states (preview any with ?state=). */
export function Loadable({ children, empty, emptyIcon, isEmpty = false, rows = 5 }: {
  children: React.ReactNode; empty: string; emptyIcon?: LucideIcon; isEmpty?: boolean; rows?: number;
}) {
  const { state, retry } = useMockLoad();
  if (state === "loading") {
    return (
      <div className="card divide-y divide-line" aria-busy="true" aria-label="Loading">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="px-5 py-4"><Skeleton className="h-4 w-2/3" /><Skeleton className="mt-2 h-3 w-1/2" /></div>
        ))}
      </div>
    );
  }
  if (state === "error") return <ErrorState onRetry={retry} />;
  if (state === "empty" || isEmpty) return <EmptyState icon={emptyIcon} message={empty} />;
  return <>{children}</>;
}
