"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Sparkles, Undo2 } from "lucide-react";
import { approvalDetail } from "@/kit/data/cms";
import { assessments } from "@/kit/data/assessments";
import { companyName, ukDate } from "@/kit/data/sample";
import { Button } from "@/kit/ui/Button";
import { ConfirmDialog } from "@/kit/ui/Dialog";
import { Status } from "@/kit/ui/Status";
import { useToast } from "@/kit/ui/Toast";
import type { Approval } from "@/kit/data/types";
import { decide, dueText, useApprovalQueue } from "../data/approvals";
import { d3Href, refHref } from "../links";
import { PageHead } from "../shell/PageHead";
import { InlineAction } from "../ui/InlineAction";
import { Redline } from "../ui/Redline";

/** One approval: the change and AILA's view on the left, the decision on the right. Approve is the only solid button. */
export function ApprovalReview({ a }: { a: Approval }) {
  const router = useRouter();
  const toast = useToast();
  const { waiting } = useApprovalQueue();
  const [returning, setReturning] = useState(false);
  const d = approvalDetail[a.id];
  const ai = assessments[a.id];
  const open = a.status === "Awaiting review" && !d?.higher;
  const position = waiting.findIndex((x) => x.id === a.id);
  const subject = refHref(a.refId);

  const finish = (status: "Approved" | "Returned") => {
    decide(a, status);
    const next = waiting.find((x) => x.id !== a.id);
    const left = waiting.length - 1;
    toast.success(`${status}. ${left ? `${left} left.` : "You have cleared everything."}`);
    router.push(next ? d3Href("approvals", next.id) : d3Href("approvals"));
  };

  return (
    <div className="mx-auto max-w-[1040px]">
      <PageHead crumbs={[{ label: "Approvals", href: d3Href("approvals") }, { label: a.title }]} title={a.title} sub={`Submitted by ${a.submittedBy} on ${ukDate(a.submitted)}, ${dueText(a.due)}`} />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          {d && (
            <section aria-labelledby="d3-change" className="card p-6">
              <h2 id="d3-change" className="font-sans text-meta font-semibold uppercase tracking-wide text-muted"><span className="font-sans font-semibold">The change: {d.topic}</span></h2>
              <p className="mt-4 text-h2 leading-snug"><Redline from={d.standard} to={d.proposed} /></p>
              <p className="mt-4 text-copy text-muted">{companyName(d.companyId)}, {d.instrument}, {d.clause.toLowerCase()}</p>
            </section>
          )}
          {ai && (
            <section aria-labelledby="d3-ai" className="rounded-card border border-line bg-tint p-6">
              <h2 id="d3-ai" className="flex items-center gap-2 text-copy font-semibold text-heading">
                <Sparkles size={16} className="text-primary" aria-hidden /> AILA recommends: {ai.recommendation}
              </h2>
              <p className="mt-2 text-copy leading-relaxed text-body">{ai.why}</p>
              <p className="mt-3 text-meta text-muted">Checked against: {ai.rule}</p>
            </section>
          )}
          {subject && <p className="text-copy text-muted">Need more context? <InlineAction href={subject}>Open the record this changes</InlineAction></p>}
        </div>

        <aside aria-label="Decision" className="card h-fit p-6 lg:sticky lg:top-24">
          <Status status={d?.higher && a.status === "Awaiting review" ? "Waiting on higher tier" : a.status} tone={d?.higher ? "neutral" : undefined} />
          {open ? (
            <>
              <p className="mt-3 text-copy text-body">{position >= 0 ? `${position + 1} of ${waiting.length} waiting on you.` : ""} Your decision goes straight to {a.submittedBy}.</p>
              <div className="mt-5 flex flex-col gap-3">
                {ai?.recommendation === "Return" ? (
                  <>
                    <Button icon={Undo2} onClick={() => setReturning(true)}>Return with a reason</Button>
                    <Button variant="secondary" icon={Check} onClick={() => finish("Approved")}>Approve anyway</Button>
                  </>
                ) : (
                  <>
                    <Button icon={Check} onClick={() => finish("Approved")}>Approve</Button>
                    <Button variant="secondary" icon={Undo2} onClick={() => setReturning(true)}>Return with a reason</Button>
                  </>
                )}
              </div>
            </>
          ) : (
            <p className="mt-3 text-copy text-muted">{d?.higher && a.status === "Awaiting review" ? "A higher tier decides this one. Nothing for you to do." : "This has been decided."}</p>
          )}
        </aside>
      </div>

      <ConfirmDialog
        open={returning}
        onClose={() => setReturning(false)}
        title="Return with a reason"
        body={`${a.submittedBy} sees your reason and can resubmit.`}
        confirmLabel="Return"
        reasonLabel="Reason for returning"
        onConfirm={() => { setReturning(false); finish("Returned"); }}
      />
    </div>
  );
}
