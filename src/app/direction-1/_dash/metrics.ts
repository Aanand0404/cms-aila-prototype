import { approvalDetail } from "@/kit/data/cms";
import type { Approval, Contract, Tier } from "@/kit/data/types";
import type { Role } from "@/kit/role/RoleContext";
import { contractListHref, isCurrent, isLive, tierOf } from "../_d1/contractQuery";
import { to } from "../_d1/href";
import { decidedOn } from "./approvalDates";
import { attentionHref, typesFor, type AttentionItem } from "./attention";
import { buckets, inBucket } from "./buckets";
import { TIERS, type DashFilters, type TierFilter, type Window } from "./filters";

/** One labelled value on a chart. `href` is the filtered list it opens. */
export type Datum = { key: string; label: string; value: number; href: string };
export type LineSeries = { name: string; data: Datum[] };

const tierMatch = (companyId: string, tier: TierFilter) => tier === "all" || tierOf(companyId) === tier;

/** Current contracts (not Completed or Withdrawn) by tier. */
export function tierDatums(contracts: Contract[]): Datum[] {
  return TIERS.map((t: Tier) => ({
    key: t, label: t, value: contracts.filter((c) => isCurrent(c) && tierOf(c.companyId) === t).length,
    href: contractListHref({ tier: t, scope: "current" }),
  }));
}

/** Active or signed contracts ending in each week or month of the window. */
export function expiryDatums(contracts: Contract[], w: Window, tier: TierFilter): Datum[] {
  const t = tier === "all" ? undefined : tier;
  return buckets(w.from, w.to, w.unit).map((b) => ({
    key: b.key, label: b.label,
    value: contracts.filter((c) => isLive(c) && inBucket(c.end, b) && tierMatch(c.companyId, tier)).length,
    href: contractListHref({ scope: "live", tier: t, from: b.from, to: b.to }),
  }));
}

const approvalsHref = (by: "submitted" | "approved", from: string, end: string, tier: TierFilter) =>
  to(`approvals?by=${by}&from=${from}&to=${end}${tier === "all" ? "" : `&tier=${tier}`}`);

/** Approvals submitted and approved in each slot of the look-back window. */
export function approvalSeries(list: Approval[], w: Window, tier: TierFilter): LineSeries[] {
  const mine = list.filter((a) => tierMatch(approvalDetail[a.id]?.companyId ?? "", tier));
  const slots = buckets(w.from, w.to, w.unit);
  return [
    { name: "Submitted", data: slots.map((b) => ({ key: b.key, label: b.label, value: mine.filter((a) => inBucket(a.submitted, b)).length, href: approvalsHref("submitted", b.from, b.to, tier) })) },
    { name: "Approved", data: slots.map((b) => ({ key: b.key, label: b.label, value: mine.filter((a) => a.status === "Approved" && inBucket(decidedOn(a) || "0000-00-00", b)).length, href: approvalsHref("approved", b.from, b.to, tier) })) },
  ];
}

/** Needs attention items counted by type, for the types this role can see. */
export function attentionDatums(items: AttentionItem[], role: Role, f: DashFilters): Datum[] {
  const mine = items.filter((i) => tierMatch(i.companyId, f.tier));
  return typesFor(role).map((t) => ({ key: t.type, label: t.label, value: mine.filter((i) => i.type === t.type).length, href: attentionHref(t.type, f) }));
}

/** Approvals matching an ?by=&from=&to=&tier= query from the line chart. */
export const tierMatches = tierMatch;

export function approvalsInRange(list: Approval[], by: string, from: string, end: string, tier: TierFilter): Approval[] {
  return list.filter((a) => {
    const date = by === "approved" ? (a.status === "Approved" ? decidedOn(a) : "") : a.submitted;
    return !!date && date >= from && date <= end && tierMatch(approvalDetail[a.id]?.companyId ?? "", tier);
  });
}
