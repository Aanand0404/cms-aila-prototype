import type { Tier } from "@/kit/data/types";
import type { ExpiringContract } from "./data";
import { addMonths, endOfMonth, endOfWeek, isIsoDate, longDate } from "./dates";

export type TierFilter = Tier | "All";
export type RangeKey = "week" | "month" | "quarter" | "custom";
export type Range = { key: RangeKey; from: string; to: string };

export const TIERS: Tier[] = ["Bronze", "Silver", "Platinum"];
export const RANGE_LABEL: Record<RangeKey, string> = { week: "This week", month: "This month", quarter: "Next 3 months", custom: "Custom" };

/** The window a preset covers, starting today. */
export function presetRange(key: Exclude<RangeKey, "custom">, today: string): Range {
  const to = key === "week" ? endOfWeek(today) : key === "month" ? endOfMonth(today) : addMonths(today, 3);
  return { key, from: today, to };
}

/** Error text for a custom range, or null when it is valid. */
export function rangeError(from: string, to: string): string | null {
  if (!isIsoDate(from) || !isIsoDate(to)) return "Enter both a start date and an end date.";
  if (to < from) return "The end date must be on or after the start date.";
  return null;
}

export const inRange = (iso: string, r: Range) => iso >= r.from && iso <= r.to;
export const matchesTier = (t: Tier, f: TierFilter) => f === "All" || t === f;

export function filterContracts(rows: ExpiringContract[], tier: TierFilter, range: Range): ExpiringContract[] {
  return rows.filter((r) => matchesTier(r.tier, tier) && inRange(r.end, range)).sort((a, b) => a.end.localeCompare(b.end));
}

/** "This week (17 December 2026 to 20 December 2026)" style description for captions. */
export function describeRange(r: Range): string {
  return `${RANGE_LABEL[r.key]}: ${longDate(r.from)} to ${longDate(r.to)}`;
}
