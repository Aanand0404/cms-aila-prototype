export type Tone = "green" | "amber" | "red" | "blue" | "lilac" | "grey";

/** Neutral chip; the only colour is AILA's status dot. The word always carries the meaning. */
const dots: Record<Tone, string> = {
  green: "bg-status-success",
  amber: "bg-status-warning",
  red: "bg-status-error",
  blue: "bg-status-info",
  lilac: "",
  grey: "",
};

export function Pill({ tone = "grey", children }: { tone?: Tone; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[13px] text-heading whitespace-nowrap">
      {dots[tone] && <span className={`w-2 h-2 rounded-full ${dots[tone]}`} aria-hidden />}
      {children}
    </span>
  );
}

const statusTones: Record<string, Tone> = {
  Active: "green", Signed: "green", Approved: "green", Valid: "green", Compliant: "green", "Agreement issued": "green", Completed: "grey",
  Draft: "grey", Issued: "blue", "Pending signatures": "amber", Pending: "amber", Requested: "amber", Expiring: "amber", "Awaiting review": "amber",
  Returned: "red", Rejected: "red", Expired: "red", Missing: "red", Withdrawn: "grey", Overdue: "red", Suspended: "red", Invited: "blue",
  Platinum: "grey", Silver: "grey", Bronze: "grey",
};

export function StatusPill({ status }: { status: string }) {
  return <Pill tone={statusTones[status] ?? "grey"}>{status}</Pill>;
}
