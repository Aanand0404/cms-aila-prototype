"use client";
import Link from "next/link";
import { ukDate } from "@/kit/data/sample";
import type { Approval } from "@/kit/data/types";
import { ListRow, RowList } from "@/kit/ui/ListRow";
import { approvalsInRange } from "../_dash/metrics";
import { decidedOn } from "../_dash/approvalDates";
import { TIERS, type TierFilter } from "../_dash/filters";
import { recordHref, to } from "../_d1/href";

const ISO = /^\d{4}-\d{2}-\d{2}$/;

/** Read the line chart's ?by=&from=&to=&tier= query; null when it is not there or not valid. */
export function readRange(p: URLSearchParams) {
  const by = p.get("by"), from = p.get("from") ?? "", end = p.get("to") ?? "", t = p.get("tier");
  if ((by !== "submitted" && by !== "approved") || !ISO.test(from) || !ISO.test(end)) return null;
  const tier: TierFilter = t && TIERS.includes(t as never) ? (t as TierFilter) : "all";
  return { by, from, end, tier } as const;
}

/** Approvals submitted (or approved) in a date range, opened from the dashboard's line chart. */
export function RangeList({ approvals, range }: { approvals: Approval[]; range: NonNullable<ReturnType<typeof readRange>> }) {
  const list = approvalsInRange(approvals, range.by, range.from, range.end, range.tier);
  return (
    <div>
      <p className="mb-3 text-meta text-muted" role="status">
        Filtered: <span className="font-medium text-heading">{range.by} {ukDate(range.from)} to {ukDate(range.end)}{range.tier === "all" ? "" : `, ${range.tier}`}</span> ({list.length}).{" "}
        <Link href={to("approvals")} className="font-medium text-primary hover:underline">Clear filter</Link>
      </p>
      {list.length === 0 ? <p className="border-y border-line py-4 text-copy text-muted">No approvals were {range.by} in this period.</p> : (
        <RowList label={`Approvals ${range.by} in the period`}>
          {list.map((a) => (
            <ListRow key={a.id} title={a.title} status={a.status} href={recordHref("approvals", a.id)}
              meta={range.by === "approved" ? `Approved ${ukDate(decidedOn(a))}` : `Submitted ${ukDate(a.submitted)} by ${a.submittedBy}`} />
          ))}
        </RowList>
      )}
    </div>
  );
}
