"use client";
import { useMemo } from "react";
import { useStore, setApprovalStatus, setVariationStatus } from "@/kit/data/store";
import { approvalDetail } from "@/kit/data/cms";
import { daysUntil } from "@/kit/data/sample";
import type { Approval } from "@/kit/data/types";

const byDue = (a: Approval, b: Approval) => a.due.localeCompare(b.due);

/** Approvals split the way the user thinks about them: mine to decide, someone else's, already done. */
export function useApprovalQueue() {
  const approvals = useStore((s) => s.approvals);
  return useMemo(() => {
    const open = approvals.filter((a) => a.status === "Awaiting review");
    return {
      waiting: open.filter((a) => !approvalDetail[a.id]?.higher).sort(byDue),
      higher: open.filter((a) => approvalDetail[a.id]?.higher).sort(byDue),
      decided: approvals.filter((a) => a.status !== "Awaiting review"),
    };
  }, [approvals]);
}

/** Records a decision. Variations follow their approval so the contract page stays in step. */
export function decide(a: Approval, status: "Approved" | "Returned") {
  setApprovalStatus(a.id, status);
  if (a.kind === "Variation") setVariationStatus(a.refId, status === "Approved" ? "Approved" : "Rejected");
}

export function dueText(date: string) {
  const n = daysUntil(date);
  if (n < 0) return `overdue by ${-n} day${n === -1 ? "" : "s"}`;
  if (n === 0) return "due today";
  if (n === 1) return "due tomorrow";
  return `due in ${n} days`;
}
