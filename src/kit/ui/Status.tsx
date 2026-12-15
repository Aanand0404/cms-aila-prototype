/**
 * Status: always a word plus a dot, never colour alone. Quiet by design: no filled background,
 * so a row never has more than one coloured element competing for attention.
 */
export type StatusTone = "positive" | "attention" | "critical" | "info" | "neutral";

const dot: Record<StatusTone, string> = {
  positive: "bg-success",
  attention: "bg-warning-dot",
  critical: "bg-danger",
  info: "bg-info-dot",
  neutral: "bg-neutral-dot",
};

const text: Record<StatusTone, string> = {
  positive: "text-body",
  attention: "text-warning",
  critical: "text-danger",
  info: "text-body",
  neutral: "text-muted",
};

/** Every status word used in the sample data, mapped to one of five tones. */
const toneOf: Record<string, StatusTone> = {
  Active: "positive", Signed: "positive", Approved: "positive", Valid: "positive", Compliant: "positive", "Agreement issued": "positive",
  Completed: "neutral", Draft: "neutral", Withdrawn: "neutral",
  Issued: "info", Invited: "info",
  "Pending signatures": "attention", Pending: "attention", Requested: "attention", Expiring: "attention", "Awaiting review": "attention", "Ready for review": "attention",
  Returned: "critical", Rejected: "critical", Expired: "critical", Missing: "critical", Overdue: "critical", Suspended: "critical",
};

export const statusTone = (status: string): StatusTone => toneOf[status] ?? "neutral";

export function Status({ status, tone, className = "" }: { status: string; tone?: StatusTone; className?: string }) {
  const t = tone ?? statusTone(status);
  return (
    <span className={`inline-flex items-center gap-2 text-copy whitespace-nowrap ${text[t]} ${className}`}>
      <span className={`h-2 w-2 shrink-0 rounded-full ${dot[t]}`} aria-hidden />
      {status}
    </span>
  );
}
