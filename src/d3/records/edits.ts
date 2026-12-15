"use client";
import { useMemo, useSyncExternalStore } from "react";
import { companies as seedCompanies, students as seedStudents } from "@/kit/data/sample";
import type { Company, Student } from "@/kit/data/types";

/** Session edits to student and company records (the shared store holds contracts, approvals and users). Resets on reload. */
type Edits = { students: Record<string, Partial<Student>>; companies: Record<string, Partial<Company>> };
let edits: Edits = { students: {}, companies: {} };
const listeners = new Set<() => void>();
const subscribe = (l: () => void) => { listeners.add(l); return () => listeners.delete(l); };
const snapshot = () => edits;

export function saveStudent(id: string, patch: Partial<Student>) {
  edits = { ...edits, students: { ...edits.students, [id]: { ...edits.students[id], ...patch } } };
  listeners.forEach((l) => l());
}
export function saveCompany(id: string, patch: Partial<Company>) {
  edits = { ...edits, companies: { ...edits.companies, [id]: { ...edits.companies[id], ...patch } } };
  listeners.forEach((l) => l());
}

export function useStudents(): Student[] {
  const e = useSyncExternalStore(subscribe, snapshot, snapshot);
  return useMemo(() => seedStudents.map((s) => ({ ...s, ...e.students[s.id] })), [e]);
}
export function useCompanies(): Company[] {
  const e = useSyncExternalStore(subscribe, snapshot, snapshot);
  return useMemo(() => seedCompanies.map((c) => ({ ...c, ...e.companies[c.id] })), [e]);
}
