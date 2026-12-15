import { AtSign, CalendarClock, ClipboardCheck, Info, ShieldAlert, Undo2, type LucideIcon } from "lucide-react";
import { TODAY } from "@/kit/data/sample";
import type { NoteType } from "./types";

/** Every type has a word label and an icon, so colour is never the only signal. */
export const TYPES: { id: NoteType; label: string; icon: LucideIcon; tone: string }[] = [
  { id: "approval", label: "Approvals", icon: ClipboardCheck, tone: "bg-tint text-primary" },
  { id: "expiring", label: "Expiring contracts", icon: CalendarClock, tone: "bg-warning-tint text-warning" },
  { id: "compliance", label: "Compliance", icon: ShieldAlert, tone: "bg-danger-tint text-danger" },
  { id: "return", label: "Returns", icon: Undo2, tone: "bg-info-tint text-info" },
  { id: "mention", label: "Mentions", icon: AtSign, tone: "bg-lilac-tint text-lilac" },
  { id: "system", label: "System", icon: Info, tone: "bg-surface-2 text-muted" },
];

export const typeMeta = (t: NoteType) => TYPES.find((x) => x.id === t) ?? TYPES[5];

/** Singular label for one item, e.g. "Approval". */
export const typeWord: Record<NoteType, string> = {
  approval: "Approval", expiring: "Expiring contract", compliance: "Compliance", return: "Returned", mention: "Mention", system: "System",
};

/** "Today, 09:12", "Yesterday, 15:41" or "02/12/2026, 11:05" against the sample today (24-hour, UTC). */
export function when(iso: string): string {
  const day = iso.slice(0, 10);
  const time = iso.slice(11, 16);
  const diff = Math.round((Date.parse(TODAY) - Date.parse(day)) / 86400000);
  if (diff === 0) return `Today, ${time}`;
  if (diff === 1) return `Yesterday, ${time}`;
  const [y, m, d] = day.split("-");
  return `${d}/${m}/${y}, ${time}`;
}
