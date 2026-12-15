import { TODAY, ukDate } from "@/kit/data/sample";
import type { Tier } from "@/kit/data/types";
import type { Unit } from "./buckets";
import { addDays, addMonths, diffDays, endOfMonth, endOfWeek, isIsoDate } from "./dates";

export type RangeKey = "week" | "month" | "quarter" | "custom";
export type TierFilter = Tier | "all";
export type DashFilters = { range: RangeKey; from: string; to: string; tier: TierFilter };

export const TIERS: Tier[] = ["Bronze", "Silver", "Platinum"];
export const RANGE_OPTIONS: { value: RangeKey; label: string }[] = [
  { value: "week", label: "This week" },
  { value: "month", label: "This month" },
  { value: "quarter", label: "Next 3 months" },
  { value: "custom", label: "Custom range" },
];
export const DEFAULT_FILTERS: DashFilters = { range: "quarter", from: "", to: "", tier: "all" };
/** Longest custom range we accept, in days. */
const MAX_SPAN = 731;

const isRange = (v: string | null): v is RangeKey => RANGE_OPTIONS.some((o) => o.value === v);
const isTier = (v: string | null): v is TierFilter => v === "all" || TIERS.includes(v as Tier);

/** Why a custom range is not usable, or null when it is. */
export function customRangeError(from: string, to: string): string | null {
  if (!isIsoDate(from) || !isIsoDate(to)) return "Choose both a start date and an end date.";
  if (from > to) return "The start date must be on or before the end date.";
  if (diffDays(from, to) > MAX_SPAN) return "Choose a range of 2 years or less.";
  return null;
}

/** Filters from the URL, or null when the URL carries none (so saved ones can be restored). */
export function parseFilters(p: URLSearchParams | null): DashFilters | null {
  if (!p || (!p.has("range") && !p.has("tier"))) return null;
  const range = p.get("range");
  const tier = p.get("tier");
  const from = p.get("from") ?? "";
  const to = p.get("to") ?? "";
  return {
    range: isRange(range) ? range : DEFAULT_FILTERS.range,
    tier: isTier(tier) ? tier : "all",
    from: isIsoDate(from) ? from : "",
    to: isIsoDate(to) ? to : "",
  };
}

export function serialiseFilters(f: DashFilters): string {
  const q = new URLSearchParams({ range: f.range, tier: f.tier });
  if (f.range === "custom") {
    if (f.from) q.set("from", f.from);
    if (f.to) q.set("to", f.to);
  }
  return q.toString();
}

export type Window = { from: string; to: string; unit: Unit; label: string };

const unitFor = (days: number): Unit => (days <= 14 ? "day" : days <= 62 ? "week" : "month");
const span = (from: string, to: string) => `${ukDate(from)} to ${ukDate(to)}`;

/** The forward window used for expiries: from the sample date to the end of the chosen range. */
export function forwardWindow(f: DashFilters): Window {
  if (f.range === "week") return { from: TODAY, to: endOfWeek(TODAY), unit: "week", label: `this week (${span(TODAY, endOfWeek(TODAY))})` };
  if (f.range === "month") return { from: TODAY, to: endOfMonth(TODAY), unit: "week", label: `this month (${span(TODAY, endOfMonth(TODAY))})` };
  if (f.range === "custom" && !customRangeError(f.from, f.to)) {
    const days = diffDays(f.from, f.to);
    return { from: f.from, to: f.to, unit: days <= 62 ? "week" : "month", label: span(f.from, f.to) };
  }
  const to = addDays(addMonths(TODAY, 3), -1);
  return { from: TODAY, to, unit: "month", label: `the next 3 months (${span(TODAY, to)})` };
}

/** The same length of time looking back from the sample date, used for approvals. */
export function backWindow(f: DashFilters): Window {
  if (f.range === "week") return { from: addDays(TODAY, -6), to: TODAY, unit: "day", label: "the last 7 days" };
  if (f.range === "month") return { from: addDays(TODAY, -27), to: TODAY, unit: "week", label: "the last 4 weeks" };
  if (f.range === "custom" && !customRangeError(f.from, f.to)) {
    const days = diffDays(f.from, f.to);
    return { from: addDays(TODAY, -days), to: TODAY, unit: unitFor(days), label: `the last ${days + 1} days` };
  }
  return { from: addDays(addMonths(TODAY, -3), 1), to: TODAY, unit: "month", label: "the last 3 months" };
}
