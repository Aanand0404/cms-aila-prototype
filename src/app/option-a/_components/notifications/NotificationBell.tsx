"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Bell, CheckCheck } from "lucide-react";
import { markAllRead, useStore } from "@/kit/data/store";
import { useToast } from "@/kit/ui/Toast";
import { A } from "../nav";
import { NotificationRow } from "./NotificationRow";
import { sortByWhen } from "./notificationMeta";

const MAX_ITEMS = 5;

/**
 * Bell with unread count and a disclosure dropdown (not a menu: it holds links and a button).
 * `dark` is the phone top bar version. Esc or a click outside closes it and focus returns to the bell.
 */
export function NotificationBell({ dark = false }: { dark?: boolean }) {
  const items = useStore((s) => s.notifications);
  const unread = items.filter((n) => n.unread).length;
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const headingId = useId();
  const toast = useToast();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onPointer); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const onBlur = (e: React.FocusEvent) => {
    if (e.relatedTarget && !wrap.current?.contains(e.relatedTarget as Node)) setOpen(false);
  };

  const markAll = () => { markAllRead(); toast.success("All notifications marked as read"); };
  const latest = sortByWhen(items).slice(0, MAX_ITEMS);
  const label = unread > 0 ? `Notifications, ${unread} unread` : "Notifications, none unread";
  const trigger = dark
    ? "h-9 w-9 rounded-md border border-sidebar-border text-sidebar-text hover:bg-sidebar-hover"
    : "h-10 w-10 rounded-[6px] text-heading hover:bg-surface-2";

  return (
    <div ref={wrap} onBlur={onBlur} className="lg:relative">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={label}
        title="Notifications"
        onClick={() => setOpen((o) => !o)}
        className={`relative inline-flex items-center justify-center ${trigger}`}
      >
        <Bell size={dark ? 17 : 18} aria-hidden />
        {unread > 0 && (
          <span aria-hidden className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-bold text-on-primary">
            {unread > 99 ? "99+" : unread}
          </span>
        )}
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={headingId}
        hidden={!open}
        className="on-light absolute right-3 top-full z-40 mt-2 w-[calc(100vw-24px)] max-w-[380px] rounded-[8px] border border-line bg-surface text-body shadow-lg lg:right-0"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
          <div>
            <h2 id={headingId} className="text-[15px] font-semibold text-heading">Notifications</h2>
            <p className="text-[12px] text-muted">{unread > 0 ? `${unread} unread` : "All read"}</p>
          </div>
          <button
            type="button"
            onClick={markAll}
            disabled={unread === 0}
            className="inline-flex h-9 items-center gap-1.5 rounded-[6px] px-2 text-[13px] font-semibold text-primary hover:bg-surface-2 disabled:cursor-not-allowed disabled:text-muted disabled:hover:bg-transparent"
          >
            <CheckCheck size={16} aria-hidden /> Mark all as read
          </button>
        </div>

        {latest.length === 0 ? (
          <p className="px-4 py-6 text-[14px] text-muted">You have no notifications.</p>
        ) : (
          <ul className="max-h-[min(60vh,420px)] divide-y divide-line overflow-y-auto px-4">
            {latest.map((n) => (
              <li key={n.id}><NotificationRow n={n} compact onOpen={() => setOpen(false)} /></li>
            ))}
          </ul>
        )}

        <div className="border-t border-line px-4 py-3">
          <Link href={`${A}/notifications`} onClick={() => setOpen(false)} className="text-[14px] font-semibold text-primary hover:underline">
            See all notifications
          </Link>
        </div>
      </div>
    </div>
  );
}
