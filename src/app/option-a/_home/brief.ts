import type { Role } from "@/kit/role/RoleContext";
import type { AttentionItem, BriefLine, ExpiringContract } from "./data";
import { endOfWeek } from "./dates";

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** The morning brief AILA writes, built from the same sample data the dashboard shows. One action per line. */
export function briefLines(role: Role, contracts: ExpiringContract[], attention: AttentionItem[], today: string): BriefLine[] {
  const week = contracts.filter((c) => c.end <= endOfWeek(today));
  const platinum = week.filter((c) => c.tier === "Platinum").length;
  const high = attention.filter((a) => a.severity === "High");
  const approval = attention.find((a) => a.href === "approvals");
  const lines: BriefLine[] = [
    { id: "b1", text: `${plural(week.length, "contract")} end this week${platinum ? `, including ${platinum} Platinum` : ""}. None of them has a renewal started yet.`, action: "View contracts", href: "contracts" },
    { id: "b2", text: `${plural(high.length, "item")} marked High need you today. The most urgent: ${high[0]?.title.toLowerCase() ?? "none"}.`, action: "Open compliance", href: "compliance" },
  ];
  if (approval) lines.push({ id: "b3", text: `${approval.reason} is waiting for your approval.`, action: "Review approval", href: "approvals" });
  lines.push(role === "Admin"
    ? { id: "b4", text: "Priya Shah asked for Strategic Advisor access 2 days ago.", action: "Review access", href: "users" }
    : { id: "b4", text: "Kestrel Media has not signed SA-2026-307. A reminder went 5 days ago.", action: "Send reminder", href: "contracts" });
  return lines;
}
