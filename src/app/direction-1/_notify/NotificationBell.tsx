"use client";
import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { Bell } from "lucide-react";
import { to } from "../_d1/href";
import { NoteIcon } from "./NoteIcon";
import { when } from "./format";
import { markRead, useNotifications } from "./store";

const LATEST = 5;

/** Header bell: unread count badge and a dropdown of the latest items. Esc, outside click or tabbing away closes it. */
export function NotificationBell() {
  const { notes, unread } = useNotifications();
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    wrap.current?.querySelector<HTMLElement>("[data-panel] a, [data-panel] button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); button.current?.focus(); }
    };
    const onDown = (e: MouseEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onDown);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("mousedown", onDown); };
  }, [open]);

  const close = () => setOpen(false);
  const label = unread ? `Notifications, ${unread} unread` : "Notifications, none unread";

  return (
    <div ref={wrap} className="relative" onBlur={(e) => { if (!wrap.current?.contains(e.relatedTarget as Node)) close(); }}>
      <button ref={button} type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls={panelId} aria-label={label} title="Notifications"
        className="relative inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-heading hover:bg-tint">
        <Bell size={18} aria-hidden />
        {unread > 0 && (
          <span aria-hidden className="absolute -right-1.5 -top-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-danger px-1 text-[11px] font-bold leading-none text-white ring-2 ring-surface">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </button>
      {open && (
        <div id={panelId} data-panel role="region" aria-label="Latest notifications"
          className="fixed inset-x-2 top-[68px] z-40 rounded-panel border border-line bg-surface shadow-raised sm:absolute sm:inset-x-auto sm:right-0 sm:top-12 sm:w-[384px]">
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
            <h2 className="text-[15px] font-semibold text-heading">Notifications</h2>
            <span className="text-[12px] text-muted">{unread ? `${unread} unread` : "All read"}</span>
          </div>
          {notes.length === 0 ? (
            <p className="px-4 py-6 text-center text-sm text-muted">You&apos;re all caught up.</p>
          ) : (
            <ul className="max-h-[60vh] divide-y divide-line overflow-y-auto">
              {notes.slice(0, LATEST).map((n) => (
                <li key={n.id}>
                  <Link href={to(n.href)} onClick={() => { markRead([n.id]); close(); }} className="flex gap-3 px-4 py-3 hover:bg-surface-2 focus-visible:bg-surface-2">
                    <NoteIcon type={n.type} size={30} />
                    <span className="min-w-0 flex-1">
                      <span className={`block text-sm leading-snug text-heading ${n.unread ? "font-semibold" : ""}`}>{n.title}</span>
                      <span className="mt-0.5 flex items-center gap-2 text-[12px] text-muted">
                        {when(n.when)}
                        {n.unread && <><span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden /><span className="font-semibold text-primary">Unread</span></>}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-2.5">
            <button type="button" disabled={!unread} onClick={() => markRead(notes.map((n) => n.id))}
              className="min-h-[32px] text-sm text-muted hover:text-heading disabled:cursor-not-allowed disabled:opacity-60">Mark all as read</button>
            <Link href={to("notifications")} onClick={close} className="inline-flex min-h-[32px] items-center text-sm font-semibold text-primary hover:underline">
              View all notifications
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
