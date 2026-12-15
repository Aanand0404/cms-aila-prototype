/** Small ISO date helpers (UTC, yyyy-mm-dd) for the dashboard. No time zones, no libraries. */
const DAY = 86400000;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LONG_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const parts = (iso: string) => new Date(`${iso.slice(0, 10)}T00:00:00Z`);
export const toIso = (ms: number) => new Date(ms).toISOString().slice(0, 10);
export const addDays = (iso: string, n: number) => toIso(Date.parse(`${iso.slice(0, 10)}T00:00:00Z`) + n * DAY);
export const diffDays = (from: string, to: string) => Math.round((Date.parse(to.slice(0, 10)) - Date.parse(from.slice(0, 10))) / DAY);

export function addMonths(iso: string, n: number): string {
  const d = parts(iso);
  return toIso(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, d.getUTCDate()));
}
/** Monday of the week that contains iso. */
export const startOfWeek = (iso: string) => addDays(iso, -((parts(iso).getUTCDay() + 6) % 7));
/** Sunday of the week that contains iso. */
export const endOfWeek = (iso: string) => addDays(startOfWeek(iso), 6);
export const startOfMonth = (iso: string) => `${iso.slice(0, 7)}-01`;
export function endOfMonth(iso: string): string {
  const d = parts(iso);
  return toIso(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0));
}

export const isIsoDate = (s: string | null | undefined): s is string =>
  !!s && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));

/** "7 Dec" */
export const dayMonth = (iso: string) => `${parts(iso).getUTCDate()} ${MONTHS[parts(iso).getUTCMonth()]}`;
/** "Dec 2026" */
export const monthYear = (iso: string) => `${MONTHS[parts(iso).getUTCMonth()]} ${parts(iso).getUTCFullYear()}`;
/** "Friday 4 December 2026" */
export function longDate(iso: string): string {
  const d = parts(iso);
  return `${DAYS[d.getUTCDay()]} ${d.getUTCDate()} ${LONG_MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}
/** Today's real date on this device as ISO (local calendar day). */
export function realToday(): string {
  const n = new Date();
  return toIso(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()));
}
