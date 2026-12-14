import { complianceDocs, daysUntil, isExpiring, ukDate } from "@/kit/data/sample";
import { approvalDetail } from "@/kit/data/cms";
import type { LiveData } from "./context";
import type { Reply, ReplyTable } from "./answers";
import { currentBase } from "./base";

/** Directions whose Ask AILA answers come back as actionable tables (Direction 3: Morning Briefing). */
const TABLE_BASES = ["/direction-3"];

const has = (q: string, words: string[]) => words.some((w) => q.includes(w));

function approvalsTable(base: string, d: LiveData): ReplyTable {
  const rows = d.approvals
    .filter((a) => a.status === "Awaiting review" && !approvalDetail[a.id]?.higher)
    .sort((a, b) => a.due.localeCompare(b.due))
    .map((a) => ({ cells: [a.title, ukDate(a.due)], href: `${base}/approvals/?id=${a.id}`, action: "Review" }));
  return { caption: "Approvals waiting on you", columns: ["Item", "Due"], rows };
}

function expiringTable(base: string, d: LiveData): ReplyTable {
  const rows = d.contracts
    .filter(isExpiring)
    .sort((a, b) => a.end.localeCompare(b.end))
    .map((k) => ({ cells: [`${k.ref}: ${k.title}`, `${ukDate(k.end)} (${daysUntil(k.end)} days)`], href: `${base}/contracts/?id=${k.id}`, action: "Open" }));
  return { caption: "Contracts ending within 60 days", columns: ["Contract", "Ends"], rows };
}

function gapsTable(base: string): ReplyTable {
  const rows = complianceDocs
    .filter((x) => x.status !== "Valid")
    .map((x) => ({ cells: [x.title, x.status], href: `${base}/${x.subjectType === "Student" ? "students" : "companies"}/?id=${x.subjectId}`, action: "Open record" }));
  return { caption: "Compliance documents needing attention", columns: ["Document", "Status"], rows };
}

/** Adds a table of rows the user can act on, when the question asks for a list. Other directions get the reply unchanged. */
export function withTable(reply: Reply, question: string, d: LiveData): Reply {
  const base = currentBase();
  if (!TABLE_BASES.includes(base)) return reply;
  const q = question.toLowerCase();
  let table: ReplyTable | undefined;
  if (has(q, ["complian", "document", "gap", "missing", "dbs", "insurance"])) table = gapsTable(base);
  else if (has(q, ["expir", "ending", "renew", "end date"])) table = expiringTable(base, d);
  else if (has(q, ["approv", "attention", "decide", "waiting", "today", "return"])) table = approvalsTable(base, d);
  return table && table.rows.length ? { ...reply, table } : reply;
}
