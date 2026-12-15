"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Sparkles } from "lucide-react";
import { setApprovalStatus, setVariationStatus, useStore } from "@/kit/data/store";
import { approvalTasks } from "@/kit/data/tasks";
import { assessments } from "@/kit/data/assessments";
import { approvalDetail } from "@/kit/data/cms";
import { companyName, ukDate } from "@/kit/data/sample";
import type { Approval } from "@/kit/data/types";
import { Button, ButtonLink } from "@/kit/ui/Button";
import { ConfirmDialog } from "@/kit/ui/Dialog";
import { Status } from "@/kit/ui/Status";
import { useToast } from "@/kit/ui/Toast";
import { Redline } from "../_d1/Facts";
import { PageHeader } from "../_d1/PageHeader";
import { to } from "../_d1/href";

/** What changed, in one shape, whatever the approval kind. */
function changeOf(a: Approval, variations: { id: string; change: string }[]) {
  const d = approvalDetail[a.id];
  if (d) return { topic: d.topic, from: d.standard, to: d.proposed, where: `${d.instrument} · ${d.clause} clause`, companyId: d.companyId, higher: d.higher };
  const v = variations.find((x) => x.id === a.refId);
  return { topic: a.kind, from: v ? "As issued" : undefined, to: v?.change ?? a.title, where: a.kind, companyId: undefined, higher: false };
}

/** Left side: the document, with the changed clause highlighted where it sits. */
function DocumentPane({ a, change }: { a: Approval; change: ReturnType<typeof changeOf> }) {
  return (
    <section aria-label="Document" className="card p-6 sm:p-10 font-display leading-relaxed text-body">
      <p className="text-meta font-sans uppercase tracking-[0.08em] text-muted">{change.where}</p>
      <h2 className="mt-2 text-h2 text-heading">{a.title}</h2>
      <p className="mt-1 font-sans text-meta text-muted">Between UCL Computer Science and {change.companyId ? companyName(change.companyId) : "the company"}</p>
      <ol className="mt-8 space-y-5 text-[15px]">
        <li><strong className="text-heading">1. Parties.</strong> This document is made under the Friends of UCL Computer Science framework and its annexes.</li>
        <li><strong className="text-heading">2. Term.</strong> The placement runs for the dates set out in the schedule, unless varied in writing.</li>
        <li className="-mx-3 rounded-card border-l-4 border-warning bg-warning-tint px-3 py-3">
          <strong className="text-heading">3. {change.topic}.</strong>{" "}
          <span className="font-sans text-copy"><Redline from={change.from} to={change.to} /></span>
          <span className="mt-1 block font-sans text-meta text-muted">Changed clause</span>
        </li>
        <li><strong className="text-heading">4. Confidentiality.</strong> Each party keeps the other&apos;s confidential information private and uses it only for the project.</li>
        <li><strong className="text-heading">5. Governing law.</strong> This document is governed by the laws of England and Wales.</li>
      </ol>
    </section>
  );
}

/** Split-screen approval review. Approve is the only primary action; Return is quiet and asks for a reason. */
export function Review({ a }: { a: Approval }) {
  const router = useRouter();
  const { success: toast } = useToast();
  const approvals = useStore((s) => s.approvals);
  const variations = useStore((s) => s.variations);
  const [returning, setReturning] = useState(false);
  const queue = approvalTasks(approvals);
  const pos = queue.findIndex((t) => t.id === `t-${a.id}`);
  const change = changeOf(a, variations);
  const ai = assessments[a.id];
  const open = a.status === "Awaiting review" && !change.higher;

  const decide = (status: "Approved" | "Returned") => {
    setApprovalStatus(a.id, status);
    if (a.kind === "Variation") setVariationStatus(a.refId, status === "Approved" ? "Approved" : "Rejected");
    toast(status === "Approved" ? `${a.title} approved` : `${a.title} returned to ${a.submittedBy}`);
    const nextTask = queue.find((t) => t.id !== `t-${a.id}`);
    router.push(nextTask ? to(nextTask.href) : to("approvals"));
  };

  return (
    <div className="mx-auto max-w-page">
      <PageHeader title="Review" description={pos >= 0 ? `${pos + 1} of ${queue.length} waiting on you` : undefined} back={{ href: to("approvals"), label: "Approvals" }} />
      <div className="grid gap-6 xl:grid-cols-[1fr_400px] xl:items-start">
        <DocumentPane a={a} change={change} />
        <aside aria-label="Decision" className="space-y-5 xl:sticky xl:top-24">
          <section className="card p-6">
            <h2 className="text-h3 font-semibold text-heading">The change</h2>
            <p className="mt-1 text-meta text-muted">{change.topic}</p>
            <p className="mt-3 text-lead"><Redline from={change.from} to={change.to} /></p>
            <p className="mt-4 text-meta text-muted">Submitted {ukDate(a.submitted)} by {a.submittedBy} · due {ukDate(a.due)}</p>
          </section>
          {ai && (
            <section className="rounded-card border border-line bg-tint p-5">
              <p className="flex items-center gap-2 text-copy font-semibold text-heading"><Sparkles size={16} aria-hidden /> AILA suggests: {ai.recommendation}</p>
              <p className="mt-2 text-copy text-body">{ai.why}</p>
              <p className="mt-2 text-meta text-muted">Rule: {ai.rule}</p>
            </section>
          )}
          <section className="card p-6">
            {open ? (
              <>
                <h2 className="text-h3 font-semibold text-heading">Your decision</h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Button icon={Check} onClick={() => decide("Approved")}>Approve</Button>
                  <Button variant="secondary" onClick={() => setReturning(true)}>Return with a reason</Button>
                </div>
              </>
            ) : (
              <>
                <Status status={change.higher && a.status === "Awaiting review" ? "Waiting on higher tier" : a.status} />
                <p className="mt-3 text-copy text-body">{change.higher && a.status === "Awaiting review" ? "This deviation goes to the higher tier. You will be told when it is decided." : "This item has been decided. Nothing more is needed from you."}</p>
                {queue.length > 0 && <div className="mt-4"><ButtonLink href={to(queue[0].href)}>Review next</ButtonLink></div>}
              </>
            )}
          </section>
        </aside>
      </div>
      <ConfirmDialog open={returning} onClose={() => setReturning(false)} onConfirm={() => { setReturning(false); decide("Returned"); }}
        title="Return this item?" body={`${a.submittedBy} will see your reason and can resubmit.`} confirmLabel="Return" reasonLabel="Reason for returning" />
    </div>
  );
}
