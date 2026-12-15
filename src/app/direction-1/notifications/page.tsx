"use client";
import { useEffect } from "react";
import { useRole } from "@/kit/role/RoleContext";
import { useMockLoad } from "@/kit/useMockLoad";
import { ErrorState, Skeleton } from "@/kit/ui/States";
import { Button } from "@/kit/ui/Button";
import { useToast } from "@/kit/ui/Toast";
import { PageHeader } from "../_d1/PageHeader";
import { CaughtUp } from "../_notify/CaughtUp";
import { NotesList } from "../_notify/NotesList";
import { PreviewSwitch } from "../_notify/PreviewSwitch";
import { Tabs } from "../_notify/Tabs";
import { TypeFilter } from "../_notify/TypeFilter";
import { TYPES } from "../_notify/format";
import { markRead, markUnread, useNotifications } from "../_notify/store";
import { useQuery } from "../_notify/useQuery";
import type { NoteType } from "../_notify/types";

const PANEL = "notifications-panel";
const TAB_IDS = ["all", "unread", "mentions"] as const;

/** Notifications: All, Unread and Mentions tabs, type filter, per-item and bulk mark as read, and a state preview. */
export default function NotificationsPage() {
  const { role } = useRole();
  const { success: toast } = useToast();
  const { notes: live, unread } = useNotifications();
  const q = useQuery();
  const { state, retry } = useMockLoad();

  const preview = q.get("state") ?? "";
  const tab = (TAB_IDS as readonly string[]).includes(q.get("tab") ?? "") ? q.get("tab")! : "all";
  const typeParam = q.get("type");
  const type = TYPES.some((t) => t.id === typeParam) ? (typeParam as NoteType) : null;

  // "Unread" and "Read" previews set the session read state once, so the page stays interactive afterwards.
  useEffect(() => {
    const ids = live.map((n) => n.id);
    if (preview === "unread") markUnread(ids);
    if (preview === "read" || preview === "empty") markRead(ids);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preview, role]);

  const notes = preview === "empty" ? [] : live;
  const inTab = notes.filter((n) => (tab === "unread" ? n.unread : tab === "mentions" ? n.type === "mention" : true));
  const shown = type ? inTab.filter((n) => n.type === type) : inTab;
  const counts = Object.fromEntries(TYPES.map((t) => [t.id, inTab.filter((n) => n.type === t.id).length]));
  const tabs = [
    { id: "all", label: "All", count: notes.length },
    { id: "unread", label: "Unread", count: notes.filter((n) => n.unread).length },
    { id: "mentions", label: "Mentions", count: notes.filter((n) => n.type === "mention").length },
  ];
  const shownUnread = notes.filter((n) => n.unread).length;
  const typeLabel = TYPES.find((t) => t.id === type)?.label.toLowerCase();

  const body = () => {
    if (state === "loading") {
      return (
        <div role="status" aria-busy="true" aria-label="Loading notifications" className="divide-y divide-line">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="flex gap-4 py-4"><Skeleton className="h-9 w-9 rounded-full" /><div className="flex-1"><Skeleton className="h-3 w-1/4" /><Skeleton className="mt-2 h-4 w-2/3" /><Skeleton className="mt-2 h-3 w-1/2" /></div></div>
          ))}
        </div>
      );
    }
    if (state === "error") return <div className="py-6"><ErrorState message="We couldn't load your notifications." onRetry={retry} /></div>;
    if (!inTab.length) {
      const msg = tab === "mentions" ? "Nobody has mentioned you recently. When a colleague tags you on a record, it appears here."
        : "Nothing needs you right now. New approvals, returns and expiry reminders will appear here.";
      return <CaughtUp message={msg} />;
    }
    if (!shown.length) {
      return (
        <div role="status" className="py-12 text-center">
          <p className="text-sm text-muted">No {typeLabel} notifications in this view.</p>
          <Button variant="secondary" className="mt-3" onClick={() => q.set("type", null)}>Show all types</Button>
        </div>
      );
    }
    return <NotesList notes={shown} />;
  };

  return (
    <div className="mx-auto min-w-0 max-w-[920px]">
      <PageHeader title="Notifications"
        description={`${shownUnread ? `${shownUnread} unread` : "All read"} · Showing items for ${role === "Admin" ? "Admin" : "Strategic Advisor"}`}
        action={<Button disabled={!shownUnread || state !== "ready"} onClick={() => { markRead(notes.map((n) => n.id)); toast("All notifications marked as read"); }}>Mark all as read</Button>} />
      <PreviewSwitch value={preview} onChange={(id) => q.set("state", id || null)} />
      <div className="mt-6 space-y-4">
        <Tabs tabs={tabs} active={tab} panelId={PANEL} onChange={(id) => q.set("tab", id === "all" ? null : id)} />
        {state === "ready" && inTab.length > 0 && <TypeFilter value={type} counts={counts} onChange={(t) => q.set("type", t)} />}
      </div>
      <section id={PANEL} role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-2">
        {body()}
      </section>
      <p className="sr-only" aria-live="polite">{unread} unread notifications</p>
    </div>
  );
}
