"use client";
import { useState } from "react";
import { Check, FileText, Sparkles, Undo2 } from "lucide-react";
import type { Approval } from "@/kit/data/types";
import { Button } from "@/kit/ui/Button";
import { ConfirmDialog } from "@/kit/ui/Dialog";
import { ukDate } from "@/kit/data/sample";
import { dueLabel } from "@/kit/data/tasks";
import { daysUntil } from "@/kit/data/sample";
import { changeFor, contextFor } from "../../_lib/queue";
import { Redline } from "../Redline";
import { FullClausePanel } from "./FullClausePanel";

export type Decision = { status: "Approved" | "Returned"; overridden: boolean };

type Props = { approval: Approval; onDecide: (d: Decision) => void; onSkip?: () => void };

/** One approval, reduced to the change it asks for, AILA's view of it, and the decision. */
export function DecisionCard({ approval, onDecide, onSkip }: Props) {
  const [overriding, setOverriding] = useState(false);
  const [details, setDetails] = useState(false);
  const change = changeFor(approval);
  const { detail, assessment, meta } = contextFor(approval);
  const rec = assessment?.recommendation;
  const other = rec === "Approve" ? "Return" : "Approve";
  const asStatus = (r: "Approve" | "Return") => (r === "Approve" ? "Approved" : "Returned");

  return (
    <article aria-labelledby={`t-${approval.id}`} className="rounded-panel border border-line bg-surface shadow-card">
      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-meta font-semibold uppercase tracking-wider text-muted">{detail ? `${detail.clause} clause · ${detail.topic}` : approval.kind}</p>
          <p className="text-meta text-muted">Due {ukDate(approval.due)} ({dueLabel(daysUntil(approval.due)).toLowerCase()})</p>
        </div>
        <h2 id={`t-${approval.id}`} className="mt-2 font-display text-h2 text-heading">{approval.title}</h2>
        <p className="mt-1 text-copy text-muted">{meta}</p>

        {change && (
          <section aria-label="The change" className="mt-8">
            <p className="text-copy font-semibold text-heading">{change.label}</p>
            <Redline from={change.from} to={change.to} className="mt-2 text-h2" />
            {change.clause && (
              <p className="mt-3 text-copy text-muted">Standard: {change.clause.standard}. Proposed: {change.clause.proposed}.</p>
            )}
          </section>
        )}
      </div>

      <section aria-label="AILA pre-assessment" className="border-t border-line bg-surface-2 px-6 py-5 sm:px-8">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-ctl bg-tint text-primary"><Sparkles size={16} aria-hidden /></span>
          <div className="min-w-0">
            <p className="text-copy font-semibold text-heading">
              {rec ? <>AILA recommends: {rec === "Approve" ? "approve" : "return"}</> : "AILA has no recommendation for this item"}
            </p>
            {assessment && <p className="mt-1 max-w-read text-copy text-body">{assessment.why}</p>}
            {assessment && <p className="mt-2 text-meta text-muted">Checked against: {assessment.rule}</p>}
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-3 border-t border-line px-6 py-5 sm:px-8">
        {rec ? (
          <>
            <Button icon={rec === "Approve" ? Check : Undo2} onClick={() => onDecide({ status: asStatus(rec), overridden: false })}>
              {rec === "Approve" ? "Approve, as AILA recommends" : "Return, as AILA recommends"}
            </Button>
            <Button variant="secondary" onClick={() => setOverriding(true)}>{other} instead</Button>
          </>
        ) : (
          <>
            <Button icon={Check} onClick={() => onDecide({ status: "Approved", overridden: false })}>Approve</Button>
            <Button variant="secondary" onClick={() => setOverriding(true)}>Return</Button>
          </>
        )}
        <div className="flex gap-1 sm:ml-auto">
          <Button variant="ghost" icon={FileText} onClick={() => setDetails(true)}>Full clause</Button>
          {onSkip && <Button variant="ghost" onClick={onSkip}>Skip for now</Button>}
        </div>
      </div>

      <ConfirmDialog
        open={overriding}
        onClose={() => setOverriding(false)}
        onConfirm={() => { setOverriding(false); onDecide({ status: rec ? asStatus(other) : "Returned", overridden: !!rec }); }}
        title={rec ? `${other} against AILA's recommendation?` : "Return this item?"}
        body={rec ? `Your reason is saved with the decision so the next reviewer can see why AILA was overridden.` : `${approval.submittedBy} sees your reason with the returned item.`}
        confirmLabel={rec ? `${other} instead` : "Return"}
        reasonLabel={rec ? "Why are you overriding AILA?" : "Reason for returning"}
      />
      <FullClausePanel approval={approval} open={details} onClose={() => setDetails(false)} />
    </article>
  );
}
