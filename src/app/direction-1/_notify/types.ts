import type { Role } from "@/kit/role/RoleContext";

/** The six notification types the Notifications page filters by. */
export type NoteType = "approval" | "expiring" | "compliance" | "return" | "mention" | "system";

export type Note = {
  id: string;
  type: NoteType;
  title: string;
  body: string;
  /** ISO date-time, relative to the sample "today". */
  when: string;
  /** Unread when the sample data loads. */
  unread: boolean;
  /** Direction 1 path of the related record, e.g. "approvals?id=a2". */
  href: string;
  /** Verb for the action button, e.g. "Review approval". */
  action: string;
  /** Who sees this item. */
  roles: Role[];
};
