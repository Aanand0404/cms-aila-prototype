import type { Approval } from "@/kit/data/types";
import { approvals as seedApprovals, companyName, ukDate } from "@/kit/data/sample";
import { approvalDetail } from "@/kit/data/cms";
import { history } from "@/kit/data/history";
import { assessments } from "@/kit/data/assessments";

export const BASE = "/direction-2";

/** In my queue: awaiting review and not escalated to a higher approval tier. Most urgent first. */
export const inMyQueue = (a: Approval) => a.status === "Awaiting review" && !approvalDetail[a.id]?.higher;

export const queueOf = (list: Approval[]) => list.filter(inMyQueue).sort((x, y) => x.due.localeCompare(y.due));

export const waitingHigher = (list: Approval[]) =>
  list.filter((a) => a.status === "Awaiting review" && approvalDetail[a.id]?.higher);

/** Items that started in my queue and now carry a decision (works across page visits). */
export const decidedOf = (list: Approval[]) => {
  const start = new Set(seedApprovals.filter(inMyQueue).map((a) => a.id));
  return list.filter((a) => start.has(a.id) && a.status !== "Awaiting review");
};

export type TheChange = {
  /** What changed, e.g. "Public liability" or "End date". */
  label: string;
  from: string;
  to: string;
  /** The standard position and the proposal as written, when they differ from from/to. */
  clause?: { standard: string; proposed: string };
};

/**
 * The single change an approval asks for. Where the record history holds concrete values for the
 * same instrument (e.g. a variation's end date) those are the redline; otherwise the standard
 * position is redlined against the proposed deviation.
 */
export function changeFor(a: Approval): TheChange | null {
  const d = approvalDetail[a.id];
  if (!d) return null;
  const ev = history.find((h) => h.field && h.from && h.to && h.what.includes(d.instrument));
  if (ev) return { label: ev.field!, from: ev.from!, to: ev.to!, clause: { standard: d.standard, proposed: d.proposed } };
  return { label: d.topic, from: d.standard, to: d.proposed };
}

export function contextFor(a: Approval) {
  const d = approvalDetail[a.id];
  return {
    detail: d,
    assessment: assessments[a.id],
    company: d ? companyName(d.companyId) : "",
    meta: d
      ? `${companyName(d.companyId)} · ${d.instrument} · submitted ${ukDate(a.submitted)} by ${a.submittedBy}`
      : `Submitted ${ukDate(a.submitted)} by ${a.submittedBy}`,
  };
}
