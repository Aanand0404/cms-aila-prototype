import { approvalDetail } from "./cms";
import { companies, complianceDocs, companyName, daysUntil, isExpiring, students, ukDate } from "./sample";
import type { Approval, Contract } from "./types";

/**
 * "Needs you today": one urgency-sorted list built from the shared sample data. Direction 1 shows it
 * as an inbox, Direction 2 as a focused queue, Direction 3 as a briefing. Same data, same order.
 */
export type TaskKind = "approval" | "expiring" | "compliance";

export type Task = {
  id: string;
  kind: TaskKind;
  /** What the item is, e.g. "Insurance certificate: Brightwater Health". */
  title: string;
  /** Why it needs the user, in one short phrase. */
  reason: string;
  /** ISO date it is due or lapses. */
  due: string;
  daysLeft: number;
  /** Path inside a direction, without the base, e.g. "approvals?id=a3". */
  href: string;
  /** The single primary action for this item. */
  action: string;
};

const subjectName = (type: "Student" | "Company", id: string) =>
  type === "Student" ? students.find((s) => s.id === id)?.name ?? "Unknown" : companies.find((c) => c.id === id)?.name ?? "Unknown";

export function approvalTasks(approvals: Approval[]): Task[] {
  return approvals
    .filter((a) => a.status === "Awaiting review" && !approvalDetail[a.id]?.higher)
    .map((a) => {
      const d = approvalDetail[a.id];
      return {
        id: `t-${a.id}`, kind: "approval" as const, title: a.title,
        reason: d ? `${d.topic}: ${d.standard} to ${d.proposed}` : `Submitted by ${a.submittedBy}`,
        due: a.due, daysLeft: daysUntil(a.due), href: `approvals?id=${a.id}`, action: "Review",
      };
    });
}

export function expiringTasks(contracts: Contract[]): Task[] {
  return contracts.filter(isExpiring).map((c) => ({
    id: `t-${c.id}`, kind: "expiring" as const, title: `${c.ref}: ${c.title}`,
    reason: `${companyName(c.companyId)} contract ends ${ukDate(c.end)}`,
    due: c.end, daysLeft: daysUntil(c.end), href: `contracts?id=${c.id}`, action: "Start variation",
  }));
}

/** Missing, expired, or expiring within 30 days. */
export function complianceTasks(): Task[] {
  return complianceDocs
    .filter((d) => d.status === "Missing" || d.status === "Expired" || (d.status === "Expiring" && daysUntil(d.expires) <= 30))
    .map((d) => ({
      id: `t-${d.id}`, kind: "compliance" as const, title: d.title,
      reason: d.status === "Missing" ? `${d.kind} not on file for ${subjectName(d.subjectType, d.subjectId)}` : `${d.kind} ${d.status === "Expired" ? "expired" : "expires"} ${ukDate(d.expires)}`,
      due: d.expires || "2026-12-04", daysLeft: d.expires ? daysUntil(d.expires) : 0,
      href: `${d.subjectType === "Student" ? "students" : "companies"}?id=${d.subjectId}`, action: "Upload document",
    }));
}

/** Every task, most urgent first (overdue and missing at the top). */
export function tasksFor(approvals: Approval[], contracts: Contract[]): Task[] {
  return [...approvalTasks(approvals), ...expiringTasks(contracts), ...complianceTasks()].sort((a, b) => a.daysLeft - b.daysLeft);
}

/** "Due in 3 days", "Due today", "4 days overdue". */
export function dueLabel(days: number): string {
  if (days === 0) return "Due today";
  if (days < 0) return `${-days} day${days === -1 ? "" : "s"} overdue`;
  return `${days} day${days === 1 ? "" : "s"} left`;
}
