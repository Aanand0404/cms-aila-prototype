"use client";
import { useState } from "react";
import { Info, CheckCheck } from "lucide-react";
import { useStore, setApprovalStatus } from "@/kit/data/store";
import { companyName, ukDate } from "@/kit/data/sample";
import { approvalDetail } from "@/kit/data/cms";
import type { Approval } from "@/kit/data/types";
import { Button } from "@/kit/ui/Button";
import { ConfirmDialog } from "@/kit/ui/Dialog";
import { EmptyState } from "@/kit/ui/States";
import { useToast } from "@/kit/ui/Toast";
import { PageHeader } from "../_components/PageHeader";
import { Card, SampleTag, Tabs, useTab } from "../_components/ui";
import { A } from "../_components/nav";

/** Admins and SATs both approve everything; items escalated past both tiers wait on a higher tier (read only). */
export default function Approvals() {
  const all = useStore((s) => s.approvals).filter((a) => a.status === "Awaiting review");
  const tab = useTab(["you", "higher"]);
  const toast = useToast();
  const [acting, setActing] = useState<{ a: Approval; kind: "approve" | "return" } | null>(null);
  const mine = all.filter((a) => !approvalDetail[a.id]?.higher);
  const higher = all.filter((a) => approvalDetail[a.id]?.higher);
  const rows = tab === "you" ? mine : higher;
  return (
    <>
      <PageHeader title="Approvals" badge={<SampleTag />} subtitle="Deviations from the standard terms that need a decision before a document goes out." />
      <div className="flex items-start gap-3">
        <Tabs base={`${A}/approvals`} active={tab} tabs={[{ key: "you", label: "Waiting on you", count: mine.length }, { key: "higher", label: "Waiting on a higher tier", count: higher.length }]} />
        <span className="mt-2 text-muted" title="Approved deviations are recorded in the Compliance register."><Info size={18} aria-label="About approvals" /></span>
      </div>
      {rows.length === 0 ? <Card><EmptyState icon={CheckCheck} message={tab === "you" ? "No approvals waiting on you." : "Nothing is waiting on a higher tier."} actionLabel="Go to the Dashboard" href={A} /></Card> : (
        <ul className="space-y-4">{rows.map((a) => { const d = approvalDetail[a.id]; return (
          <li key={a.id}><Card>
            <div className="pt-4 flex flex-wrap gap-4">
              <div className="flex-1 min-w-[280px]">
                <p className="font-bold text-[15px]">{a.title}</p>
                <p className="text-[12px] text-muted mt-0.5">{d ? `${companyName(d.companyId)} · ${d.instrument} · ${d.clause} clause · ` : ""}submitted {ukDate(a.submitted)} by {a.submittedBy}</p>
                {d && <dl className="grid sm:grid-cols-3 gap-3 mt-3 text-[13px]"><div><dt className="text-muted text-[12px]">Topic</dt><dd>{d.topic}</dd></div><div><dt className="text-muted text-[12px]">Standard position</dt><dd>{d.standard}</dd></div><div><dt className="text-muted text-[12px]">Proposed deviation</dt><dd className="font-semibold">{d.proposed}</dd></div></dl>}
              </div>
              {tab === "you" ? (
                <div className="flex items-start gap-2">
                  <Button variant="secondary" onClick={() => setActing({ a, kind: "return" })}>Return</Button>
                  <Button onClick={() => setActing({ a, kind: "approve" })}>Approve</Button>
                </div>
              ) : <p className="text-[13px] text-muted self-center">Waiting on Platform Super Admin</p>}
            </div>
          </Card></li>); })}</ul>
      )}
      <ConfirmDialog open={!!acting} onClose={() => setActing(null)}
        title={acting?.kind === "approve" ? "Approve this deviation?" : "Return to the requester?"}
        body={acting ? `${acting.a.title}. ${acting.kind === "approve" ? "It will be recorded in the Compliance register." : "Tell them what to change."}` : ""}
        confirmLabel={acting?.kind === "approve" ? "Approve" : "Return"} reasonLabel={acting?.kind === "return" ? "Reason" : undefined}
        onConfirm={() => { if (!acting) return; setApprovalStatus(acting.a.id, acting.kind === "approve" ? "Approved" : "Returned"); toast.success(acting.kind === "approve" ? "Approved (sample)." : "Returned with your reason (sample)."); setActing(null); }} />
    </>
  );
}
