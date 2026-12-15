import { approvalDetail } from "@/kit/data/cms";
import { companies, companyName, complianceDocs, daysUntil, students, TODAY, ukDate } from "@/kit/data/sample";
import type { Approval, Contract, Variation } from "@/kit/data/types";
import type { Role } from "@/kit/role/RoleContext";
import { isLive } from "../_d1/contractQuery";
import { recordHref, to } from "../_d1/href";
import { diffDays } from "./dates";
import { serialiseFilters, type DashFilters, type Window } from "./filters";
import { studentsWithoutSat } from "./sampleExtras";

export type AttentionType = "approval" | "returned" | "expiring" | "compliance" | "variation" | "no-contract" | "unchecked" | "no-sat";

/** Type labels, in the order they are listed when urgency is equal. */
export const ATTENTION_TYPES: { type: AttentionType; label: string; adminOnly?: boolean }[] = [
  { type: "approval", label: "Approvals waiting" },
  { type: "returned", label: "Returned to you" },
  { type: "compliance", label: "Compliance gaps" },
  { type: "expiring", label: "Contracts expiring" },
  { type: "variation", label: "Variations over 7 days" },
  { type: "no-contract", label: "Placed, no active contract" },
  { type: "unchecked", label: "Documents not checked" },
  { type: "no-sat", label: "Students with no SAT", adminOnly: true },
];
export const typeLabel = (t: AttentionType) => ATTENTION_TYPES.find((x) => x.type === t)?.label ?? t;
export const typesFor = (role: Role) => ATTENTION_TYPES.filter((t) => !t.adminOnly || role === "Admin");

export type AttentionItem = {
  id: string;
  type: AttentionType;
  title: string;
  /** Why it needs attention, in one short phrase. */
  detail: string;
  /** Days until due; negative means overdue. Used for "most urgent first". */
  daysLeft: number;
  /** Short urgency phrase, e.g. "Waiting 6 days" or "3 days overdue". */
  urgency: string;
  href: string;
  action: string;
  /** The company the item belongs to, so the tier filter can apply. */
  companyId: string;
};

export type AttentionInput = { approvals: Approval[]; contracts: Contract[]; variations: Variation[]; role: Role; window: Window; userName: string };

/** Items with no due date (already-placed students) rank after today's deadlines but before next week's. */
const NO_DEADLINE = 2;
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
const dueText = (d: number) => (d < 0 ? `${plural(-d, "day")} overdue` : d === 0 ? "Due today" : `${plural(d, "day")} left`);
const studentOf = (id: string) => students.find((s) => s.id === id);

function approvals({ approvals: list, userName }: AttentionInput): AttentionItem[] {
  return list.filter((a) => a.status === "Awaiting review" && a.submittedBy !== userName && !approvalDetail[a.id]?.higher).map((a) => {
    const waited = diffDays(a.submitted, TODAY);
    const doc = a.kind === "Compliance document";
    return {
      id: `${doc ? "u" : "a"}-${a.id}`, type: doc ? "unchecked" : "approval", title: a.title,
      detail: doc ? `Uploaded by ${a.submittedBy} on ${ukDate(a.submitted)}, not yet checked` : `From ${a.submittedBy}, submitted ${ukDate(a.submitted)}`,
      daysLeft: daysUntil(a.due), urgency: doc ? dueText(daysUntil(a.due)) : `Waiting ${plural(waited, "day")}`,
      href: recordHref("approvals", a.id), action: doc ? "Check" : "Review", companyId: approvalDetail[a.id]?.companyId ?? "",
    } satisfies AttentionItem;
  });
}

function returned({ contracts, userName }: AttentionInput): AttentionItem[] {
  return contracts.filter((c) => c.returned && c.owner === userName && c.status !== "Withdrawn").map((c) => ({
    id: `r-${c.id}`, type: "returned", title: `${c.ref}: ${c.title}`, detail: `Returned to you for changes, ${companyName(c.companyId)}`,
    daysLeft: 0, urgency: "Waiting on your changes",
    href: recordHref("contracts", c.id), action: "Fix and resend", companyId: c.companyId,
  }));
}

function expiring({ contracts, window }: AttentionInput): AttentionItem[] {
  return contracts.filter((c) => isLive(c) && c.end >= window.from && c.end <= window.to).map((c) => ({
    id: `e-${c.id}`, type: "expiring", title: `${c.ref}: ${c.title}`, detail: `${companyName(c.companyId)}, ends ${ukDate(c.end)}`,
    daysLeft: daysUntil(c.end), urgency: `Ends in ${plural(daysUntil(c.end), "day")}`, href: recordHref("contracts", c.id), action: "Renew", companyId: c.companyId,
  }));
}

function compliance(): AttentionItem[] {
  return complianceDocs
    .filter((d) => d.status === "Missing" || d.status === "Expired" || (d.status === "Expiring" && daysUntil(d.expires) <= 30))
    .map((d) => {
      const days = d.expires ? daysUntil(d.expires) : 0;
      const section = d.subjectType === "Student" ? "students" : "companies";
      return {
        id: `c-${d.id}`, type: "compliance", title: d.title,
        detail: d.status === "Missing" ? `${d.kind} not on file` : `${d.kind} ${d.status === "Expired" ? "expired" : "expires"} ${ukDate(d.expires)}`,
        daysLeft: days, urgency: d.status === "Missing" ? "Missing" : dueText(days), href: recordHref(section, d.subjectId), action: "Upload",
        companyId: d.subjectType === "Student" ? studentOf(d.subjectId)?.companyId ?? "" : d.subjectId,
      } satisfies AttentionItem;
    });
}

function variations({ variations: list, contracts }: AttentionInput): AttentionItem[] {
  return list.filter((v) => (v.status === "Requested" || v.status === "Agreement issued") && diffDays(v.requested, TODAY) > 7).map((v) => {
    const days = diffDays(v.requested, TODAY);
    const k = contracts.find((c) => c.id === v.contractId);
    return {
      id: `v-${v.id}`, type: "variation", title: `${v.ref}: ${v.change}`, detail: `${v.status}${k ? `, ${companyName(k.companyId)}` : ""}`,
      daysLeft: 7 - days, urgency: `In review ${plural(days, "day")}`, href: k ? recordHref("contracts", k.id) : to("contracts"), action: "Open", companyId: k?.companyId ?? "",
    } satisfies AttentionItem;
  });
}

function noContract({ contracts }: AttentionInput): AttentionItem[] {
  return companies.flatMap((co) => {
    const placed = students.filter((s) => s.companyId === co.id && s.status === "Active");
    if (!placed.length || contracts.some((c) => c.companyId === co.id && isLive(c))) return [];
    const started = placed.map((s) => s.startDate).sort()[0];
    return [{
      id: `n-${co.id}`, type: "no-contract" as const, title: co.name, detail: `${plural(placed.length, "placed student")}, no active contract`,
      daysLeft: NO_DEADLINE, urgency: `Placed since ${ukDate(started)}`, href: recordHref("companies", co.id), action: "Open", companyId: co.id,
    }];
  });
}

function noSat(): AttentionItem[] {
  return studentsWithoutSat.flatMap((id) => {
    const s = studentOf(id);
    if (!s) return [];
    const d = daysUntil(s.startDate);
    return [{
      id: `s-${id}`, type: "no-sat" as const, title: s.name, detail: `No SAT assigned, ${companyName(s.companyId)}`,
      daysLeft: d < 0 ? NO_DEADLINE : d, urgency: d < 0 ? `Started ${ukDate(s.startDate)}` : `Starts in ${plural(d, "day")}`, href: recordHref("students", id), action: "Assign SAT", companyId: s.companyId,
    }];
  });
}

const rank = (t: AttentionType) => ATTENTION_TYPES.findIndex((x) => x.type === t);

/** Every item for this role, most urgent first (overdue at the top, then by type order). */
export function buildAttention(input: AttentionInput): AttentionItem[] {
  const all = [...approvals(input), ...returned(input), ...expiring(input), ...compliance(), ...variations(input), ...noContract(input), ...(input.role === "Admin" ? noSat() : [])];
  return all.sort((a, b) => a.daysLeft - b.daysLeft || rank(a.type) - rank(b.type));
}

/** The full Needs attention list, optionally for one type, carrying the dashboard's range and tier. */
export function attentionHref(type?: AttentionType, f?: DashFilters): string {
  const q = new URLSearchParams(f ? serialiseFilters(f) : "");
  if (type) q.set("type", type);
  const s = q.toString();
  return to(s ? `attention?${s}` : "attention");
}
