"use client";
import Link from "next/link";
import { Bell, X } from "lucide-react";
import { markAllRead, removeNotification, useStore } from "@/kit/data/store";
import { ukDate } from "@/kit/data/sample";
import { Button, IconButton } from "@/kit/ui/Button";
import { useToast } from "@/kit/ui/Toast";
import { PageHeader } from "../_d1/PageHeader";
import { Loadable } from "../_d1/Loadable";
import { to } from "../_d1/href";

/** Notifications: newest first, unread marked with a word and a dot. Primary action: mark all as read. */
export default function NotificationsPage() {
  const { success: toast } = useToast();
  const items = useStore((s) => s.notifications);
  const unread = items.filter((n) => n.unread).length;
  return (
    <div className="mx-auto max-w-[760px]">
      <PageHeader title="Notifications" description={unread ? `${unread} unread` : "All read"}
        action={<Button disabled={!unread} onClick={() => { markAllRead(); toast("All notifications marked as read"); }}>Mark all as read</Button>} />
      <Loadable empty="No notifications. We will tell you when something needs you." emptyIcon={Bell} isEmpty={!items.length}>
        <ul aria-label="Notifications" className="card divide-y divide-line overflow-hidden">
          {items.map((n) => (
            <li key={n.id} className="flex items-start gap-3 px-5 py-4">
              <span aria-hidden className={`mt-2 h-2 w-2 shrink-0 rounded-full ${n.unread ? "bg-primary" : "bg-transparent"}`} />
              <Link href={to(n.href)} className="min-w-0 flex-1 group">
                <span className={`block text-copy group-hover:underline ${n.unread ? "font-semibold text-heading" : "text-body"}`}>{n.title}{n.unread && <span className="sr-only"> (unread)</span>}</span>
                <span className="mt-0.5 block text-meta text-muted">{n.body} · {ukDate(n.when)}</span>
              </Link>
              <IconButton icon={X} label={`Dismiss: ${n.title}`} onClick={() => { removeNotification(n.id); toast("Notification dismissed"); }} />
            </li>
          ))}
        </ul>
      </Loadable>
    </div>
  );
}
