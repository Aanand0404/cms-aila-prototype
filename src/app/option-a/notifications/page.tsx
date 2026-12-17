"use client";
import { BellOff, CheckCheck, Inbox } from "lucide-react";
import { useState } from "react";
import { markAllRead, markRead, useStore } from "@/kit/data/store";
import { Button } from "@/kit/ui/Button";
import { EmptyState, ErrorState, Skeleton } from "@/kit/ui/States";
import { useToast } from "@/kit/ui/Toast";
import { useMockLoad } from "@/kit/useMockLoad";
import { PageHeader } from "../_components/PageHeader";
import { SampleTag, Tabs, useTab } from "../_components/ui";
import { A } from "../_components/nav";
import { NotificationRow } from "../_components/notifications/NotificationRow";
import { sortByWhen } from "../_components/notifications/notificationMeta";

/** Loading: a polite live region with real text, so screen readers hear it and axe has nothing to flag. */
function LoadingList() {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">Loading notifications</span>
      <ul aria-hidden="true" className="divide-y divide-line">
        {Array.from({ length: 5 }).map((_, i) => (
          <li key={i} className="flex items-start gap-3 py-4">
            <Skeleton className="mt-1 h-2 w-2 rounded-full" />
            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton className="h-4 w-3/5" />
              <Skeleton className="h-3 w-4/5" />
              <Skeleton className="h-3 w-1/3" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Notifications() {
  const all = useStore((s) => s.notifications);
  const tab = useTab(["unread", "read"]);
  const [newest, setNewest] = useState(true);
  const { state, retry } = useMockLoad(500);
  const toast = useToast();

  const ready = state === "ready";
  const unread = all.filter((n) => n.unread).length;
  const list = sortByWhen(all.filter((n) => (tab === "unread" ? n.unread : !n.unread)), newest);
  const nothingAtAll = state === "empty" || (ready && all.length === 0);

  const markOne = (id: string, title: string) => { markRead(id); toast.success(`Marked as read: ${title}`); };

  return (
    <>
      <PageHeader
        title="Notifications"
        badge={<SampleTag />}
        subtitle={ready ? (unread > 0 ? `${unread} unread` : "You are all caught up") : undefined}
        primary={
          <Button icon={CheckCheck} disabled={!ready || unread === 0}
            onClick={() => { markAllRead(); toast.success("All notifications marked as read"); }}>
            Mark all as read
          </Button>
        }
      />

      <div className="flex flex-wrap items-end gap-x-4">
        <div className="min-w-0 flex-1">
          <Tabs base={`${A}/notifications`} active={tab}
            tabs={[{ key: "unread", label: "Unread", count: ready ? unread : undefined }, { key: "read", label: "Read", count: ready ? all.length - unread : undefined }]} />
        </div>
        <label className="mb-6 flex items-center gap-2 text-[13px] text-muted">
          Sort
          <select value={newest ? "new" : "old"} onChange={(e) => setNewest(e.target.value === "new")}
            className="h-9 rounded-[6px] border border-line bg-surface px-2 text-heading">
            <option value="new">Newest first</option>
            <option value="old">Oldest first</option>
          </select>
        </label>
      </div>

      <section aria-label={tab === "unread" ? "Unread notifications" : "Read notifications"}>
        {state === "loading" && <LoadingList />}
        {state === "error" && <ErrorState message="We could not load your notifications." onRetry={retry} />}
        {nothingAtAll && <EmptyState icon={Inbox} message="You have no notifications yet. We will list updates on contracts, approvals and imports here." actionLabel="Go to the dashboard" href={A} />}
        {ready && all.length > 0 && list.length === 0 && (
          <EmptyState icon={BellOff}
            message={tab === "unread" ? "No unread notifications. You are all caught up." : "No read notifications yet."}
            actionLabel={tab === "unread" ? "See read notifications" : "See unread notifications"}
            href={`${A}/notifications?tab=${tab === "unread" ? "read" : "unread"}`} />
        )}
        {ready && list.length > 0 && (
          <ul className="divide-y divide-line">
            {list.map((n) => (
              <li key={n.id}>
                <NotificationRow n={n} action={n.unread ? (
                  <button type="button" onClick={() => markOne(n.id, n.title)} aria-label={`Mark as read: ${n.title}`}
                    className="shrink-0 h-9 rounded-[6px] px-2 text-[13px] font-semibold text-primary hover:bg-surface-2">
                    Mark as read
                  </button>
                ) : undefined} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
