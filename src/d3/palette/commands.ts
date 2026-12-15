import { ArrowRight, FileText, MessageSquare, Search, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { searchIndex } from "@/kit/shell/GlobalSearch";
import type { Approval } from "@/kit/data/types";
import { D3, SCREENS, d3Href } from "../links";

export type Group = "Go to" | "Actions" | "Waiting on you" | "Records";
export type Command = { id: string; group: Group; label: string; hint?: string; icon: LucideIcon; href?: string; action?: "ask" };

const matches = (c: Command, q: string) => `${c.label} ${c.hint ?? ""}`.toLowerCase().includes(q);

/**
 * Everything the palette can do, filtered by the query. Admin-only screens are left out for SATs,
 * so the palette never offers a page the role cannot open.
 */
export function buildCommands(query: string, isAdmin: boolean, waiting: Approval[]): Command[] {
  const q = query.trim().toLowerCase();

  const screens: Command[] = SCREENS.filter((s) => isAdmin || !s.adminOnly).map((s) => ({
    id: `go-${s.section ?? "home"}`, group: "Go to", label: s.label, hint: s.hint, icon: s.icon, href: d3Href(s.section),
  }));

  const actions: Command[] = [
    { id: "act-next", group: "Actions", label: "Review the most urgent approval", hint: `${waiting.length} waiting`, icon: ArrowRight, href: waiting[0] ? d3Href("approvals", waiting[0].id) : d3Href("approvals") },
    { id: "act-ask", group: "Actions", label: "Ask AILA", hint: "Answers come back as tables you can act on", icon: Sparkles, action: "ask" },
    { id: "act-upload", group: "Actions", label: "Upload a file", hint: "Agreements or a compliance document", icon: FileText, href: d3Href("upload") },
  ];

  const approvals: Command[] = waiting.map((a) => ({
    id: `apr-${a.id}`, group: "Waiting on you", label: a.title, hint: a.submittedBy, icon: MessageSquare, href: d3Href("approvals", a.id),
  }));

  if (!q) return [...screens, ...actions, ...approvals.slice(0, 3)];

  const records: Command[] = searchIndex(D3)
    .filter((h) => h.label.toLowerCase().includes(q))
    .slice(0, 6)
    .map((h) => ({ id: `rec-${h.kind}-${h.id}`, group: "Records", label: h.label, hint: h.kind, icon: Search, href: h.href }));

  return [...records, ...screens.filter((c) => matches(c, q)), ...actions.filter((c) => matches(c, q)), ...approvals.filter((c) => matches(c, q))];
}
