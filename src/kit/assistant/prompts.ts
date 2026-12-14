import { CalendarClock, CheckCircle2, FilePlus2, FileSignature, History, ListChecks, MessageSquare, ShieldAlert, UserPlus } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Role } from "@/kit/role/RoleContext";
import type { AssistantContext } from "./context";

export type Prompt = { text: string; icon: LucideIcon };

/** Suggested prompts. Admins also manage users; SATs focus on approvals, placements and compliance. */
export function suggestedPrompts(role: Role, ctx: AssistantContext): Prompt[] {
  if (ctx.kind === "record") {
    const label = ctx.type.toLowerCase();
    return [
      { text: `Summarise this ${label}`, icon: MessageSquare },
      { text: `What is outstanding on this ${label}?`, icon: ListChecks },
      role === "Admin"
        ? { text: `Show the change history for this ${label}`, icon: History }
        : { text: `Is anything here waiting for my approval?`, icon: CheckCircle2 },
    ];
  }
  if (role === "Admin") {
    return [
      { text: "What needs my attention?", icon: MessageSquare },
      { text: "Which contracts are awaiting signature?", icon: FileSignature },
      { text: "Who has a pending user invite?", icon: UserPlus },
      { text: "Start a new contract", icon: FilePlus2 },
    ];
  }
  return [
    { text: "What is waiting for my approval?", icon: CheckCircle2 },
    { text: "Which students are missing compliance documents?", icon: ShieldAlert },
    { text: "Which placements end soon?", icon: CalendarClock },
  ];
}
