import { companies, ukDate } from "@/kit/data/sample";
import type { Contract, Tier } from "@/kit/data/types";
import { to } from "./href";

/** current: not Completed or Withdrawn. live: Active or Signed (the contracts that can expire). */
export type ContractScope = "current" | "live";
export type ContractQuery = { tier?: Tier; from?: string; to?: string; scope?: ContractScope };

const TIERS: Tier[] = ["Bronze", "Silver", "Platinum"];
const ISO = /^\d{4}-\d{2}-\d{2}$/;

export const isCurrent = (c: Contract) => c.status !== "Completed" && c.status !== "Withdrawn";
export const isLive = (c: Contract) => c.status === "Active" || c.status === "Signed";
export const tierOf = (companyId: string): Tier | undefined => companies.find((x) => x.id === companyId)?.tier;

/** Read ?tier, ?from, ?to (end date range) and ?scope from a contracts list URL; anything invalid is ignored. */
export function readContractQuery(p: URLSearchParams): ContractQuery {
  const q: ContractQuery = {};
  const tier = p.get("tier");
  const scope = p.get("scope");
  const from = p.get("from");
  const end = p.get("to");
  if (tier && TIERS.includes(tier as Tier)) q.tier = tier as Tier;
  if (scope === "current" || scope === "live") q.scope = scope;
  if (from && ISO.test(from)) q.from = from;
  if (end && ISO.test(end)) q.to = end;
  return q;
}

export const hasContractQuery = (q: ContractQuery) => Boolean(q.tier || q.scope || q.from || q.to);

export function matchesContract(c: Contract, q: ContractQuery): boolean {
  if (q.tier && tierOf(c.companyId) !== q.tier) return false;
  if (q.scope === "current" && !isCurrent(c)) return false;
  if (q.scope === "live" && !isLive(c)) return false;
  if (q.from && c.end < q.from) return false;
  if (q.to && c.end > q.to) return false;
  return true;
}

export function contractListHref(q: ContractQuery): string {
  const p = new URLSearchParams();
  if (q.tier) p.set("tier", q.tier);
  if (q.scope) p.set("scope", q.scope);
  if (q.from) p.set("from", q.from);
  if (q.to) p.set("to", q.to);
  const s = p.toString();
  return to(s ? `contracts?${s}` : "contracts");
}

/** "Silver, live contracts, ending 04/12/2026 to 31/12/2026" */
export function describeContractQuery(q: ContractQuery): string {
  const bits: string[] = [];
  if (q.tier) bits.push(q.tier);
  if (q.scope) bits.push(q.scope === "live" ? "active or signed" : "current (not completed or withdrawn)");
  if (q.from && q.to) bits.push(`ending ${ukDate(q.from)} to ${ukDate(q.to)}`);
  else if (q.from) bits.push(`ending on or after ${ukDate(q.from)}`);
  else if (q.to) bits.push(`ending on or before ${ukDate(q.to)}`);
  return bits.join(", ");
}
