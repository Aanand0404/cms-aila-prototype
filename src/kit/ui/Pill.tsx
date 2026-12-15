import { Status } from "./Status";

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

/** Kept for existing callers: renders the shared word-plus-dot Status. Pill is for tags (e.g. tier). */
export function StatusPill({ status }: { status: string }) {
  return <Status status={status} />;
}
