"use client";
import { useSyncExternalStore } from "react";

/**
 * Direction 2's own session state (front end only, resets on reload):
 * records the user has marked as reviewed, and field edits made on record pages.
 */
type Local = { reviewed: Record<string, true>; edits: Record<string, Record<string, string>> };

let local: Local = { reviewed: {}, edits: {} };
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => { listeners.add(l); return () => listeners.delete(l); };

export function useLocal<T>(select: (s: Local) => T): T {
  return useSyncExternalStore(subscribe, () => select(local), () => select(local));
}

export function markReviewed(id: string) {
  local = { ...local, reviewed: { ...local.reviewed, [id]: true } };
  emit();
}

export function saveEdit(id: string, field: string, value: string) {
  local = { ...local, edits: { ...local.edits, [id]: { ...local.edits[id], [field]: value } } };
  emit();
}
