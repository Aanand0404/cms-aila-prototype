import { addDays, dayMonth, endOfMonth, endOfWeek, monthYear, startOfMonth, startOfWeek } from "./dates";

export type Unit = "day" | "week" | "month";
/** One time slot on a chart axis, clipped to the window it belongs to. */
export type Bucket = { key: string; label: string; from: string; to: string };

const nextStart = (iso: string, unit: Unit) =>
  unit === "day" ? addDays(iso, 1) : unit === "week" ? addDays(startOfWeek(iso), 7) : addDays(endOfMonth(iso), 1);
const slotEnd = (iso: string, unit: Unit) => (unit === "day" ? iso : unit === "week" ? endOfWeek(iso) : endOfMonth(iso));

function label(from: string, unit: Unit): string {
  if (unit === "day") return dayMonth(from);
  if (unit === "week") return `w/c ${dayMonth(startOfWeek(from))}`;
  return monthYear(startOfMonth(from));
}

/** Split [from, to] into day, week (Monday to Sunday) or calendar-month slots. */
export function buckets(from: string, to: string, unit: Unit): Bucket[] {
  const out: Bucket[] = [];
  for (let cur = from; cur <= to && out.length < 60; cur = nextStart(cur, unit)) {
    const end = slotEnd(cur, unit);
    out.push({ key: cur, label: label(cur, unit), from: cur, to: end < to ? end : to });
  }
  return out;
}

export const inBucket = (iso: string, b: Bucket) => iso >= b.from && iso <= b.to;
