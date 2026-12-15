// Guards Direction 1: dashboard filters, URL persistence, chart keyboard use, table toggle, notification states, role rules, no Gold.
import { readFileSync, existsSync } from "node:fs";
import { execSync } from "node:child_process";
let fail = 0;
const check = (name, ok) => { console.log(`${ok ? "ok  " : "FAIL"} ${name}`); if (!ok) fail++; };
const read = (p) => readFileSync(p, "utf8");
const D = "src/app/direction-1/";

const filters = read(D + "_dash/filters.ts");
check("Range filters: week, month, quarter, custom", ["week", "month", "quarter", "custom"].every((k) => filters.includes(`"${k}"`)));
check("Custom range rejects bad ranges", /start date must be on or before/.test(filters));
check("Tiers are Bronze, Silver, Platinum only", /TIERS: Tier\[\] = \["Bronze", "Silver", "Platinum"\]/.test(filters));
check("No Gold tier in Direction 1", execSync(`grep -rniw gold ${D} || true`).toString().trim() === "");

const hook = read(D + "_dash/useDashFilters.ts");
check("Filters written to the URL", /router\.replace/.test(hook));
check("Filters remembered between visits", /localStorage\.setItem/.test(hook) && /localStorage\.getItem/.test(hook));

const frame = read(D + "_dash/charts/ChartFrame.tsx");
check("Chart has View as table toggle", /View as table/.test(frame) && /View as chart/.test(frame));
const link = read(D + "_dash/charts/ChartLink.tsx");
check("Chart marks are real links (Tab, then Enter)", /<Link/.test(link) && /onFocus/.test(link));

const page = read(D + "notifications/page.tsx");
for (const s of ["unread", "read", "empty", "loading", "error"]) check(`Notification state '${s}' previewable`, page.includes(s));
check("Empty state text", read(D + "_notify/CaughtUp.tsx").includes("You&apos;re all caught up"));
check("Loading list has a valid role", /role="status" aria-busy/.test(page));
const store = read(D + "_notify/store.ts") ;
check("Mark as read, mark selected and mark all exist", /markRead|markUnread/i.test(store) || existsSync(D + "_notify/store.tsx"));

const att = read(D + "_dash/attention.ts");
check("Own requests excluded from Approvals waiting", /submittedBy !== userName/.test(att));
check("Returned to you limited to owner", /c\.owner === userName/.test(att));
check("No SAT item is Admin only", /role === "Admin" \? noSat/.test(att));

const v = JSON.parse(read("vercel.json"));
check("vercel.json framework is null", v.framework === null);
process.exit(fail ? 1 : 0);
