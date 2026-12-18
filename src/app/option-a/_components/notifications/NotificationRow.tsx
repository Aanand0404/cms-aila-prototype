"use client";

import Link from "next/link";
import type { Notification } from "@/kit/data/types";
import { markRead } from "@/kit/data/store";
import { A } from "../nav";
import { notificationKind, notificationWhen } from "./notificationMeta";

/**
 * One notification. Read state is said in words ("Unread" / "Read") and by weight,
 * the dot is decoration only. Opening the link marks it as read.
 */
export function NotificationRow({ n, compact = false, onOpen, action }: {
  n: Notification; compact?: boolean; onOpen?: () => void; action?: React.ReactNode;
}) {
  return (
    <div className={`flex items-start gap-3 ${compact ? "py-3" : "py-4"}`}>
      <span aria-hidden className={`mt-[7px] h-2 w-2 shrink-0 rounded-full ${n.unread ? "bg-primary" : "border border-line"}`} />
      <div className="min-w-0 flex-1">
        <Link
          href={`${A}/${n.href}`}
          onClick={() => { markRead(n.id); onOpen?.(); }}
          className={`block break-words text-[14px] leading-snug hover:underline ${n.unread ? "font-semibold text-heading" : "text-body"}`}
        >
          {n.title}
        </Link>
        <p className={`mt-0.5 break-words text-[13px] text-muted ${compact ? "line-clamp-2" : ""}`}>{n.body}</p>
        <p className="mt-1 flex flex-wrap items-center gap-x-2 text-[12px] text-muted">
          {n.unread ? <span className="font-semibold text-primary">Unread</span> : <span>Read</span>}
          <span aria-hidden>·</span>
          <span>{notificationKind(n)}</span>
          <span aria-hidden>·</span>
          <time dateTime={n.when}>{notificationWhen(n.when)}</time>
        </p>
      </div>
      {action}
    </div>
  );
}
