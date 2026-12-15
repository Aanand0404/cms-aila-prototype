"use client";
import Link from "next/link";
import type { Approval } from "@/kit/data/types";
import { SidePanel } from "@/kit/ui/SidePanel";
import { ukDate } from "@/kit/data/sample";
import { BASE, contextFor } from "../../_lib/queue";

/** Full details on demand: everything the redline leaves out, in the shared side panel. */
export function FullClausePanel({ approval, open, onClose }: { approval: Approval; open: boolean; onClose: () => void }) {
  const { detail, assessment, company } = contextFor(approval);
  const rows: [string, React.ReactNode][] = [
    ["Instrument", detail?.instrument ?? approval.refId],
    ["Company", detail ? <Link className="text-primary underline underline-offset-2" href={`${BASE}/companies/?id=${detail.companyId}`}>{company}</Link> : "None"],
    ["Clause type", detail ? `${detail.clause} clause` : approval.kind],
    ["Topic", detail?.topic ?? "None"],
    ["Standard position", detail?.standard ?? "None"],
    ["Proposed deviation", detail?.proposed ?? "None"],
    ["Rule AILA checked", assessment?.rule ?? "None"],
    ["Submitted", `${ukDate(approval.submitted)} by ${approval.submittedBy}`],
    ["Decision due", ukDate(approval.due)],
  ];
  return (
    <SidePanel open={open} onClose={onClose} title="Full clause" description={approval.title}>
      <dl className="divide-y divide-line">
        {rows.map(([k, v]) => (
          <div key={k} className="grid gap-1 py-3 sm:grid-cols-[160px_1fr]">
            <dt className="text-copy text-muted">{k}</dt>
            <dd className="text-copy text-heading">{v}</dd>
          </div>
        ))}
      </dl>
    </SidePanel>
  );
}
