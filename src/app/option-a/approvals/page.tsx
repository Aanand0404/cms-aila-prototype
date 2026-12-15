"use client";
import { useRef, useState } from "react";
import { CheckCheck } from "lucide-react";
import { useStore, setApprovalStatus } from "@/kit/data/store";
import { companyName, ukDate } from "@/kit/data/sample";
import { approvalDetail } from "@/kit/data/cms";
import type { Approval } from "@/kit/data/types";
import { ConfirmDialog } from "@/kit/ui/Dialog";
import { EmptyState, ErrorState, SkeletonTable } from "@/kit/ui/States";
import { useMockLoad } from "@/kit/useMockLoad";
import { useToast } from "@/kit/ui/Toast";
import { PageHeader } from "../_components/PageHeader";
import { useTab } from "../_components/ui";
import { A } from "../_components/nav";
import { approvalSummary, type ApprovalSummary } from "./summary";
import { ApprovalTabs } from "./ApprovalTabs";
import { ApprovalRow } from "./ApprovalRow";
import { ApprovalPanel } from "./ApprovalPanel";

const summaryOf = (a: Approval): ApprovalSummary =>
  approvalSummary[a.id] ?? { title: a.title, what: approvalDetail[a.id]?.topic ?? "Change", from: approvalDetail[a.id]?.standard ?? "", to: approvalDetail[a.id]?.proposed ?? "" };

/** Admins and SATs both approve everything; items escalated past both tiers wait on a higher tier (read only). */
export default function Approvals() {
  const all = useStore((s) => s.approvals).filter((a) => a.status === "Awaiting review");
  const tab = useTab(["you", "higher"]);
  const toast = useToast();
  const load = useMockLoad(300);
  const list = useRef<HTMLUListElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [acting, setActing] = useState<"approve" | "return" | null>(null);
  const mine = all.filter((a) => !approvalDetail[a.id]?.higher);
  const higher = all.filter((a) => approvalDetail[a.id]?.higher);
  const rows = load.state === "empty" ? [] : tab === "you" ? mine : higher;
  const open = all.find((a) => a.id === openId) ?? null;

  /** Return focus to the row that opened the panel, or the nearest remaining row once it has gone. */
  const restoreFocus = (index: number) => setTimeout(() => {
    if (opener.current?.isConnected) return opener.current.focus();
    const buttons = list.current?.querySelectorAll<HTMLButtonElement>("button[data-approval]");
    const next = buttons?.[Math.min(index, buttons.length - 1)];
    (next ?? document.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]'))?.focus();
  }, 50);

  const closePanel = () => { const i = rows.findIndex((a) => a.id === openId); setOpenId(null); restoreFocus(i); };

  const confirm = () => {
    if (!open || !acting) return;
    const i = rows.findIndex((a) => a.id === open.id);
    setApprovalStatus(open.id, acting === "approve" ? "Approved" : "Returned");
    toast.success(acting === "approve" ? "Approved (sample)." : "Returned with your reason (sample).");
    setActing(null);
    setOpenId(null);
    restoreFocus(i);
  };

  return (
    <>
      <PageHeader title="Approvals" subtitle="Changes to standard terms that need a decision." />
      <ApprovalTabs base={`${A}/approvals`} active={tab} tabs={[{ key: "you", label: "Waiting on you", count: mine.length }, { key: "higher", label: "Waiting on a higher tier", count: higher.length }]} />
      {load.state === "loading" ? (
        <div className="mt-4" role="status" aria-label="Loading"><SkeletonTable rows={4} cols={2} /></div>
      ) : load.state === "error" ? (
        <ErrorState onRetry={load.retry} />
      ) : rows.length === 0 ? (
        <EmptyState icon={CheckCheck} message={tab === "you" ? "Nothing waiting on you." : "Nothing waiting on a higher tier."} actionLabel="Dashboard" href={A} />
      ) : (
        <ul ref={list} className="mt-2 divide-y divide-line border-b border-line">
          {rows.map((a) => {
            const d = approvalDetail[a.id];
            const meta = `${d ? `${companyName(d.companyId)} · ` : ""}${ukDate(a.submitted)}`;
            return <ApprovalRow key={a.id} a={a} s={summaryOf(a)} meta={meta} onOpen={(el) => { opener.current = el; setOpenId(a.id); }} />;
          })}
        </ul>
      )}
      {open && (
        <ApprovalPanel a={open} s={summaryOf(open)} d={approvalDetail[open.id]} canAct={!approvalDetail[open.id]?.higher}
          trapActive={!acting} onClose={closePanel} onAct={setActing} />
      )}
      <ConfirmDialog open={!!acting} onClose={() => setActing(null)}
        title={acting === "approve" ? "Approve this change?" : "Return to the requester?"}
        body={open ? `${summaryOf(open).title}. ${acting === "approve" ? "It will be recorded in the Compliance register." : "Tell them what to change."}` : ""}
        confirmLabel={acting === "approve" ? "Approve" : "Return"} reasonLabel={acting === "return" ? "Reason" : undefined}
        onConfirm={confirm} />
    </>
  );
}
