"use client";
import { useState, useSyncExternalStore } from "react";
import { createStableSelector } from "./stableSelect";
import { approvals as seedApprovals, companies as seedCompanies, contracts as seedContracts, notifications as seedNotifications, students as seedStudents, users as seedUsers, variations as seedVariations } from "./sample";
import type { Approval, Company, Contract, Notification, Student, User, Variation } from "./types";

/** In-memory session store so actions (approve, return, withdraw, mark read) persist while navigating. Resets on reload. */
type State = { approvals: Approval[]; contracts: Contract[]; notifications: Notification[]; users: User[]; variations: Variation[]; students: Student[]; companies: Company[] };

let state: State = { approvals: seedApprovals, contracts: seedContracts, notifications: seedNotifications, users: seedUsers, variations: seedVariations, students: seedStudents, companies: seedCompanies };
const listeners = new Set<() => void>();

export function update(fn: (s: State) => State) {
  state = fn(state);
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => { listeners.add(l); return () => listeners.delete(l); };

/** Subscribes to one slice of the store. Results are shallow-compared, so a selector that builds a
 *  new array or object (filter, map, literal) cannot trigger an infinite re-render (React #185). */
export function useStore<T>(select: (s: State) => T): T {
  const [stable] = useState(() => createStableSelector<State, T>());
  const getSnapshot = () => stable(state, select);
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export const setApprovalStatus = (id: string, status: Approval["status"]) =>
  update((s) => ({ ...s, approvals: s.approvals.map((a) => (a.id === id ? { ...a, status } : a)) }));
export const setContract = (id: string, patch: Partial<Contract>) =>
  update((s) => ({ ...s, contracts: s.contracts.map((c) => (c.id === id ? { ...c, ...patch } : c)) }));
export const setVariationStatus = (id: string, status: Variation["status"]) =>
  update((s) => ({ ...s, variations: s.variations.map((v) => (v.id === id ? { ...v, status } : v)) }));
export const markRead = (id: string) => update((s) => ({ ...s, notifications: s.notifications.map((n) => (n.id === id ? { ...n, unread: false } : n)) }));
export const markAllRead = () => update((s) => ({ ...s, notifications: s.notifications.map((n) => ({ ...n, unread: false })) }));
export const removeNotification = (id: string) => update((s) => ({ ...s, notifications: s.notifications.filter((n) => n.id !== id) }));
export const setUser = (id: string, patch: Partial<User>) =>
  update((s) => ({ ...s, users: s.users.map((u) => (u.id === id ? { ...u, ...patch } : u)) }));
export const removeUser = (id: string) => update((s) => ({ ...s, users: s.users.filter((u) => u.id !== id) }));

/* Added for record edits and the wizards (Direction 1); additive, existing helpers unchanged. */
export const setStudent = (id: string, patch: Partial<Student>) =>
  update((s) => ({ ...s, students: s.students.map((x) => (x.id === id ? { ...x, ...patch } : x)) }));
export const setCompany = (id: string, patch: Partial<Company>) =>
  update((s) => ({ ...s, companies: s.companies.map((x) => (x.id === id ? { ...x, ...patch } : x)) }));
export const addContract = (c: Contract) => update((s) => ({ ...s, contracts: [c, ...s.contracts] }));
export const addVariation = (v: Variation) => update((s) => ({ ...s, variations: [v, ...s.variations] }));
export const addApproval = (a: Approval) => update((s) => ({ ...s, approvals: [a, ...s.approvals] }));
export const addUser = (u: User) => update((s) => ({ ...s, users: [...s.users, u] }));
