export type Tone = "green" | "amber" | "red" | "blue" | "lilac" | "grey";

const tones: Record<Tone, string> = {
  green: "bg-tint text-primary",
  amber: "bg-warning-tint text-warning",
  red: "bg-danger-tint text-danger",
  blue: "bg-info-tint text-info",
  lilac: "bg-lilac-tint text-lilac",
  grey: "bg-surface-2 text-muted",
};

export function Pill({ tone = "grey", children }: { tone?: Tone; children: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-[5px] px-2 py-0.5 text-[12px] font-semibold whitespace-nowrap ${tones[tone]}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden />
      {children}
    </span>
  );
}

const statusTones: Record<string, Tone> = {
  Active: "green", Signed: "green", Approved: "green", Valid: "green", Compliant: "green", "Agreement issued": "green", Completed: "grey",
  Draft: "grey", Issued: "blue", "Pending signatures": "amber", Pending: "amber", Requested: "amber", Expiring: "amber", "Awaiting review": "amber",
  Returned: "red", Rejected: "red", Expired: "red", Missing: "red", Withdrawn: "grey", Overdue: "red", Suspended: "red", Invited: "blue",
  Platinum: "lilac", Silver: "blue", Bronze: "amber",
};

export function StatusPill({ status }: { status: string }) {
  return <Pill tone={statusTones[status] ?? "grey"}>{status}</Pill>;
}
