import { AlertTriangle, Inbox, Loader2, type LucideIcon } from "lucide-react";
import { Button, ButtonLink } from "./Button";

export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`skeleton ${className}`} aria-hidden />;
}

export function SkeletonTable({ rows = 6, cols = 5 }: { rows?: number; cols?: number }) {
  return (
    <div className="card overflow-hidden" role="status" aria-label="Loading">
      <div className="flex gap-6 bg-surface-2 px-5 py-3">{Array.from({ length: cols }).map((_, i) => <Skeleton key={i} className="h-3 flex-1" />)}</div>
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="flex items-center gap-6 border-t border-line px-5 h-[56px]">
          {Array.from({ length: cols }).map((_, c) => <Skeleton key={c} className={`h-3 flex-1 ${c === 0 ? "max-w-[220px]" : ""}`} />)}
        </div>
      ))}
      <span className="sr-only">Loading</span>
    </div>
  );
}

export function SkeletonCards({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6" aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card p-6 space-y-3"><Skeleton className="h-3 w-24" /><Skeleton className="h-7 w-16" /><Skeleton className="h-3 w-32" /></div>
      ))}
    </div>
  );
}

/** Progress loader with a real message, e.g. "Checking 12 of 40 documents". */
export function ProgressLoader({ message, value, total }: { message: string; value: number; total: number }) {
  const pct = total ? Math.round((value / total) * 100) : 0;
  return (
    <div className="card p-6" role="status" aria-live="polite">
      <div className="flex items-center gap-3 mb-3">
        <Loader2 size={20} className="animate-spin text-primary" aria-hidden />
        <p className="font-semibold text-heading">{message}</p>
        <span className="ml-auto text-[13px] text-muted">{pct}%</span>
      </div>
      <div className="h-2 rounded-full bg-surface-2 overflow-hidden" role="progressbar" aria-label={message} aria-valuemin={0} aria-valuemax={total} aria-valuenow={value}>
        <div className="h-full bg-primary transition-all duration-300" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

/** One sentence, at most one button (leave actionLabel out when there is nothing to do, e.g. an empty inbox). */
export function EmptyState({ icon: Icon = Inbox, message, actionLabel, href, onAction }: {
  icon?: LucideIcon; message: string; actionLabel?: string; href?: string; onAction?: () => void;
}) {
  return (
    <div className="card flex flex-col items-center justify-center text-center px-6 py-16">
      <div className="w-12 h-12 rounded-full bg-tint text-primary flex items-center justify-center mb-4"><Icon size={22} aria-hidden /></div>
      <p className={`text-[15px] text-heading max-w-[420px] ${actionLabel ? "mb-5" : ""}`}>{message}</p>
      {actionLabel && (href ? <ButtonLink href={href}>{actionLabel}</ButtonLink> : <Button onClick={onAction}>{actionLabel}</Button>)}
    </div>
  );
}

export function ErrorState({ message = "We couldn't load this list.", onRetry }: { message?: string; onRetry: () => void }) {
  return (
    <div className="card flex flex-col items-center justify-center text-center px-6 py-16" role="alert">
      <div className="w-12 h-12 rounded-full bg-danger-tint text-danger flex items-center justify-center mb-4"><AlertTriangle size={22} aria-hidden /></div>
      <p className="text-[15px] text-heading mb-1">{message}</p>
      <p className="text-[13px] text-muted mb-5">Check your connection, then try again.</p>
      <Button variant="secondary" onClick={onRetry}>Retry</Button>
    </div>
  );
}
