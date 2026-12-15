import { CalendarClock, CheckCircle2, FilePlus2, FileSignature, History, ListChecks, MessageSquare, ShieldAlert, UserPlus } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Role } from "@/kit/role/RoleContext";
import type { AssistantContext } from "./context";

export type Prompt = { text: string; icon: LucideIcon };

/** Suggested prompts. Admins also manage users; SATs focus on approvals, placements and compliance. */
export function suggestedPrompts(role: Role, ctx: AssistantContext): Prompt[] {
  if (ctx.kind === "record") {
    return [
      { text: "Summarise", icon: MessageSquare },
      { text: "What is outstanding?", icon: ListChecks },
      role === "Admin"
        ? { text: "Change history", icon: History }
        : { text: "Anything for my approval?", icon: CheckCircle2 },
    ];
  }
  if (role === "Admin") {
    return [
      { text: "What needs my attention?", icon: MessageSquare },
      { text: "Awaiting signature", icon: FileSignature },
      { text: "Pending invites", icon: UserPlus },
      { text: "New contract", icon: FilePlus2 },
    ];
  }
  return [
    { text: "Awaiting my approval", icon: CheckCircle2 },
    { text: "Missing compliance", icon: ShieldAlert },
    { text: "Placements ending soon", icon: CalendarClock },
  ];
}
