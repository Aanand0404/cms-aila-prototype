"use client";
import { useSyncExternalStore } from "react";
import { approvals as seedApprovals, contracts as seedContracts, notifications as seedNotifications, users as seedUsers, variations as seedVariations } from "./sample";
import type { Approval, Contract, Notification, User, Variation } from "./types";

/** In-memory session store so actions (approve, return, withdraw, mark read) persist while navigating. Resets on reload. */
type State = { approvals: Approval[]; contracts: Contract[]; notifications: Notification[]; users: User[]; variations: Variation[] };

let state: State = { approvals: seedApprovals, contracts: seedContracts, notifications: seedNotifications, users: seedUsers, variations: seedVariations };
const listeners = new Set<() => void>();

export function update(fn: (s: State) => State) {
  state = fn(state);
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => { listeners.add(l); return () => listeners.delete(l); };

export function useStore<T>(select: (s: State) => T): T {
  return useSyncExternalStore(subscribe, () => select(state), () => select(state));
}

export const setApprovalStatus = (id: string, status: Approval["status"]) =>
  update((s) => ({ ...s, approvals: s.approvals.map((a) => (a.id === id ? { ...a, status } : a)) }));
export const setContract = (id: string, patch: Partial<Contract>) =>
  update((s) => ({ ...s, contracts: s.contracts.map((c) => (c.id === id ? { ...c, ...patch } : c)) }));
export const setVariationStatus = (id: string, status: Variation["status"]) =>
  update((s) => ({ ...s, variations: s.variations.map((v) => (v.id === id ? { ...v, status } : v)) }));
export const markAllRead = () => update((s) => ({ ...s, notifications: s.notifications.map((n) => ({ ...n, unread: false })) }));
export const removeNotification = (id: string) => update((s) => ({ ...s, notifications: s.notifications.filter((n) => n.id !== id) }));
export const setUser = (id: string, patch: Partial<User>) =>
  update((s) => ({ ...s, users: s.users.map((u) => (u.id === id ? { ...u, ...patch } : u)) }));
export const removeUser = (id: string) => update((s) => ({ ...s, users: s.users.filter((u) => u.id !== id) }));
