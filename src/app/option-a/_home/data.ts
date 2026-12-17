import { companies } from "@/kit/data/sample";
import type { Tier } from "@/kit/data/types";
import type { Role } from "@/kit/role/RoleContext";
import { addDays } from "./dates";

/**
 * Home page sample data. Dates are offsets from the viewer's today, so "This week" and the brief always
 * have content. The prototype bar labels the whole site as sample data once; nothing here is real.
 */
export type ExpiringContract = { id: string; ref: string; type: string; companyId: string; company: string; tier: Tier; end: string; daysLeft: number; owner: string };
export type Severity = "High" | "Medium" | "Low";
export type AttentionItem = { id: string; title: string; reason: string; tier: Tier; daysLeft: number; severity: Severity; action: string; href: string };
export type BriefLine = { id: string; text: string; action: string; href: string };
export type UpNextTask = { id: string; time: string; title: string; meta: string };

const TYPES = ["Project Description", "Student Agreement", "Framework Agreement"] as const;
const PREFIX: Record<(typeof TYPES)[number], string> = { "Project Description": "PD", "Student Agreement": "SA", "Framework Agreement": "FA" };
const OWNERS = ["Ellie Marsh", "Daniel Okafor", "Sophie Turner", "Ravi Kumar"];

/** [days from today, type index, company index]. 24 contracts over the next 13 weeks, plus 3 further out. */
const PLAN: [number, number, number][] = [
  [1, 0, 1], [2, 1, 5], [4, 0, 4], [6, 2, 2], [9, 1, 0], [11, 0, 6], [13, 1, 3], [16, 0, 7], [18, 1, 1],
  [22, 0, 5], [25, 2, 0], [29, 1, 4], [33, 0, 2], [37, 1, 6], [41, 0, 3], [46, 1, 7], [50, 0, 1], [55, 2, 4],
  [60, 1, 5], [66, 0, 0], [71, 1, 2], [77, 0, 6], [83, 1, 7], [88, 0, 3], [104, 2, 1], [120, 0, 4], [150, 1, 0],
];

export function expiringContracts(today: string): ExpiringContract[] {
  return PLAN.map(([d, t, c], i) => {
    const co = companies[c];
    const type = TYPES[t];
    return {
      id: `e${i + 1}`, ref: `${PREFIX[type]}-2026-${String(300 + i * 7).padStart(3, "0")}`, type,
      companyId: co.id, company: co.name, tier: co.tier, end: addDays(today, d), daysLeft: d, owner: OWNERS[i % OWNERS.length],
    };
  });
}

const tierOf = (name: string): Tier => companies.find((c) => c.name === name)?.tier ?? "Bronze";

export function severityFor(daysLeft: number): Severity {
  if (daysLeft <= 2) return "High";
  if (daysLeft <= 7) return "Medium";
  return "Low";
}

/** [title, reason, company, days left, action, href, admin only]. Most urgent first after sorting. */
const ATTENTION: [string, string, string, number, string, string, boolean][] = [
  ["Insurance certificate missing", "Not on file for Fernhill Robotics", "Fernhill Robotics", -2, "Upload document", "compliance", false],
  ["Variation awaiting your approval", "PD-2026-087 fee change from £18,000 to £21,500", "Brightwater Health", 0, "Review", "approvals", false],
  ["Contract ends tomorrow", "PD-2026-300 with Brightwater Health has no renewal", "Brightwater Health", 1, "Start renewal", "contracts", false],
  ["New user waiting for access", "Priya Shah asked for SAT access on 15/12/2026", "Northwind Analytics", 2, "Review access", "users", true],
  ["Signature outstanding", "Kestrel Media has not signed SA-2026-307", "Kestrel Media", 4, "Send reminder", "contracts", false],
  ["Right to work check expiring", "Student on Larchmont Energy placement", "Larchmont Energy", 6, "Request update", "students", false],
  ["Framework renewal due", "FA-2026-321 with Fernhill Robotics ends in 6 days", "Fernhill Robotics", 6, "Start renewal", "contracts", false],
  ["Intellectual property clause flagged", "AILA found a non-standard IP clause in PD-2026-335", "Oakfield Finance", 11, "Review", "approvals", false],
  ["Bulk upload has 3 errors", "Student agreements import from 14/12/2026", "Quayside Legal", 14, "Fix errors", "bulk-upload", true],
];

export function attentionItems(role: Role): AttentionItem[] {
  return ATTENTION.filter((a) => role === "Admin" || !a[6])
    .map(([title, reason, company, daysLeft, action, href], i) => ({
      id: `n${i + 1}`, title, reason, tier: tierOf(company), daysLeft, severity: severityFor(daysLeft), action, href,
    }))
    .sort((a, b) => a.daysLeft - b.daysLeft);
}

export function upNext(role: Role): UpNextTask[] {
  const shared: UpNextTask[] = [
    { id: "u1", time: "09:30", title: "Approve PD-2026-087 variation", meta: "Brightwater Health, 10 minutes" },
    { id: "u2", time: "11:00", title: "Call Kestrel Media about signature", meta: "Ben Hughes, SA-2026-307" },
    { id: "u4", time: "15:30", title: "Check Fernhill Robotics insurance upload", meta: "Compliance, overdue by 2 days" },
  ];
  const own: UpNextTask = role === "Admin"
    ? { id: "u3", time: "14:00", title: "Give Priya Shah SAT access", meta: "Users, request from 15/12/2026" }
    : { id: "u3", time: "14:00", title: "Placement review with Larchmont Energy", meta: "Sofia Rossi, 30 minutes" };
  return [...shared, own].sort((a, b) => a.time.localeCompare(b.time));
}
