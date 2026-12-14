import { complianceDocs, students, TODAY } from "@/kit/data/sample";
import type { Role } from "@/kit/role/RoleContext";
import type { AssistantContext, LiveData } from "./context";
import { currentBase } from "./base";
import { approvalDetail } from "@/kit/data/cms";

export type ReplyTable = { caption: string; columns: string[]; rows: { cells: string[]; href: string; action: string }[] };
export type Reply = { text: string; link?: { href: string; label: string }; table?: ReplyTable };
export type Scope = "all" | "students" | "contracts" | "record";

/** UK date, for example 05/12/2026. */
const fmtDate = (iso: string) => iso.slice(0, 10).split("-").reverse().join("/");

const list = (items: string[], max = 4) => items.slice(0, max).join("; ") + (items.length > max ? `; and ${items.length - max} more` : "");

function addDays(iso: string, days: number) {
  const d = new Date(iso);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function recordReply(q: string, role: Role, ctx: Extract<AssistantContext, { kind: "record" }>): Reply {
  const label = ctx.type.toLowerCase();
  if (q.includes("history")) return { text: `${ctx.name} was last updated on 02/12/2026 by Ellie Marsh (status change). Two earlier edits were made in November. The full history is under View history on the record.` };
  if (q.includes("approval")) return { text: role === "SAT" ? `Nothing on this ${label} is waiting for your approval right now. You will see it in Approvals when it is submitted.` : `Approvals for this ${label} are listed in Approvals.`, link: { href: `${currentBase()}/approvals`, label: "Open Approvals" } };
  if (q.includes("outstanding") || q.includes("missing")) return { text: `For ${ctx.name}: one signature is still outstanding and one compliance document expires within 60 days. Nothing else is blocking.` };
  return { text: `${ctx.name}${ctx.ref ? ` (${ctx.ref})` : ""} is a ${label} in this portfolio. It is in good standing, with one item to follow up: a signature still outstanding.` };
}

/** Builds a sample reply from the prototype's sample data. Nothing is sent anywhere. */
export function sampleReply(question: string, role: Role, ctx: AssistantContext, scope: Scope, d: LiveData): Reply {
  const q = question.toLowerCase();
  if (ctx.kind === "record" && scope === "record") return recordReply(q, role, ctx);

  const awaiting = d.approvals.filter((a) => a.status === "Awaiting review" && !approvalDetail[a.id]?.higher).sort((a, b) => a.due.localeCompare(b.due));
  const unsigned = d.contracts.filter((c) => c.status === "Pending signatures" || c.status === "Issued");
  const missing = students.filter((s) => s.compliance === "Missing");
  const ending = d.contracts.filter((c) => c.status === "Active" && c.end <= addDays(TODAY, 60)).sort((a, b) => a.end.localeCompare(b.end));
  const invites = d.users.filter((u) => u.status === "Invited");

  if (q.includes("new contract") || q.startsWith("start")) return { text: "I can't create records, but the New Contract form is one click away.", link: { href: `${currentBase()}/contracts/new`, label: "New Contract" } };
  if (q.includes("invite") || q.includes("user")) {
    if (role !== "Admin") return { text: "User management is only available to Admins." };
    return { text: invites.length ? `${invites.length} invite${invites.length > 1 ? "s are" : " is"} pending: ${list(invites.map((u) => `${u.name} (${u.role})`))}.` : "No user invites are pending.", link: { href: `${currentBase()}/users`, label: "Open Users" } };
  }
  if (q.includes("approv")) return { text: awaiting.length ? `${awaiting.length} item${awaiting.length > 1 ? "s are" : " is"} waiting for review: ${list(awaiting.map((a) => `${a.title}, due ${fmtDate(a.due)}`))}.` : "Nothing is waiting for approval.", link: { href: `${currentBase()}/approvals`, label: "Open Approvals" } };
  if (q.includes("signature")) return { text: unsigned.length ? `${unsigned.length} contract${unsigned.length > 1 ? "s are" : " is"} awaiting signature: ${list(unsigned.map((c) => `${c.ref} ${c.title}`))}.` : "No contracts are awaiting signature.", link: { href: `${currentBase()}/contracts`, label: "Open Contracts" } };
  if (q.includes("compliance") || q.includes("missing")) {
    const expiring = complianceDocs.filter((c) => c.status === "Expiring" || c.status === "Expired").length;
    return { text: `${missing.length} student${missing.length === 1 ? " is" : "s are"} missing compliance documents: ${list(missing.map((s) => s.name))}. A further ${expiring} document${expiring === 1 ? "" : "s"} are expiring or expired.`, link: { href: `${currentBase()}/compliance`, label: "Open Compliance" } };
  }
  if (q.includes("end") || q.includes("expir") || q.includes("placement")) return { text: ending.length ? `${ending.length} placement${ending.length > 1 ? "s end" : " ends"} within 60 days: ${list(ending.map((c) => `${c.title} (${fmtDate(c.end)})`))}.` : "No placements end in the next 60 days." };
  if (q.includes("attention")) return { text: `Today: ${awaiting.length} approval${awaiting.length === 1 ? "" : "s"} to review, ${unsigned.length} contract${unsigned.length === 1 ? "" : "s"} awaiting signature and ${missing.length} student${missing.length === 1 ? "" : "s"} missing compliance documents. Start with Approvals: the earliest is due ${awaiting[0] ? fmtDate(awaiting[0].due) : "soon"}.`, link: { href: `${currentBase()}/approvals`, label: "Open Approvals" } };
  return { text: "I can answer questions about students, companies, contracts, approvals and compliance in this sample data. Try one of the suggested prompts." };
}
