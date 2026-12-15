"use client";
import { useMemo, useSyncExternalStore } from "react";
import { useRole } from "@/kit/role/RoleContext";
import { NOTES } from "./data";
import type { Note } from "./types";

/** Read state for this browser session only (prototype: nothing is saved). id -> unread. */
let unreadById: Record<string, boolean> = Object.fromEntries(NOTES.map((n) => [n.id, n.unread]));
const listeners = new Set<() => void>();

function set(ids: string[], unread: boolean) {
  unreadById = { ...unreadById, ...Object.fromEntries(ids.map((id) => [id, unread])) };
  listeners.forEach((l) => l());
}

export const markRead = (ids: string[]) => set(ids, false);
export const markUnread = (ids: string[]) => set(ids, true);

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => { listeners.delete(cb); };
}
const snapshot = () => unreadById;

/** Notifications for the current role, newest first, with the session read state applied. */
export function useNotifications(): { notes: Note[]; unread: number } {
  const { role } = useRole();
  const state = useSyncExternalStore(subscribe, snapshot, snapshot);
  return useMemo(() => {
    const notes = NOTES.filter((n) => n.roles.includes(role))
      .map((n) => ({ ...n, unread: state[n.id] ?? n.unread }))
      .sort((a, b) => b.when.localeCompare(a.when));
    return { notes, unread: notes.filter((n) => n.unread).length };
  }, [role, state]);
}
