import type { Notification } from "@/kit/data/types";
import { ukDate } from "@/kit/data/sample";

/** UK date and 24-hour time, e.g. "04/12/2026, 09:12 UTC". */
export function notificationWhen(iso: string): string {
  const time = iso.length >= 16 ? iso.slice(11, 16) : "";
  return time ? `${ukDate(iso)}, ${time} UTC` : ukDate(iso);
}

/** A short word for what the notification is about, so the list never relies on colour. */
export function notificationKind(n: Notification): string {
  if (n.href.startsWith("approvals")) return "Approval";
  if (n.href.startsWith("compliance")) return "Compliance";
  if (n.href.startsWith("bulk-upload") || n.href.startsWith("import")) return "Import";
  if (n.href.startsWith("variations")) return "Variation";
  return "Contract";
}

/** Newest first by default. */
export function sortByWhen(list: Notification[], newestFirst = true): Notification[] {
  return [...list].sort((a, b) => (newestFirst ? b.when.localeCompare(a.when) : a.when.localeCompare(b.when)));
}
