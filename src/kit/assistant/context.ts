import { companies, complianceDocs, students } from "@/kit/data/sample";
import type { Approval, Contract, User, Variation } from "@/kit/data/types";
import { baseOf } from "./base";

export type RecordType = "Student" | "Company" | "Contract" | "Variation" | "Approval" | "Compliance document" | "User";

/** What Ask AILA is looking at: the whole portfolio, or the record on the current detail page. */
export type AssistantContext =
  | { kind: "portfolio" }
  | { kind: "record"; type: RecordType; id: string; name: string; ref?: string };

export type LiveData = { contracts: Contract[]; variations: Variation[]; approvals: Approval[]; users: User[] };

const SECTIONS: Record<string, RecordType> = {
  students: "Student",
  companies: "Company",
  contracts: "Contract",
  variations: "Variation",
  approvals: "Approval",
  compliance: "Compliance document",
  users: "User",
};

/** Segments that are pages, not record ids (for example /contracts/new). */
const NOT_IDS = new Set(["new", "import", "edit"]);

function lookup(type: RecordType, id: string, d: LiveData): { name: string; ref?: string } | null {
  switch (type) {
    case "Student": { const s = students.find((x) => x.id === id); return s ? { name: s.name, ref: s.degree } : null; }
    case "Company": { const c = companies.find((x) => x.id === id); return c ? { name: c.name, ref: c.legalName } : null; }
    case "Contract": { const c = d.contracts.find((x) => x.id === id); return c ? { name: c.title, ref: c.ref } : null; }
    case "Variation": { const v = d.variations.find((x) => x.id === id); return v ? { name: v.change, ref: v.ref } : null; }
    case "Approval": { const a = d.approvals.find((x) => x.id === id); return a ? { name: a.title, ref: a.kind } : null; }
    case "Compliance document": { const c = complianceDocs.find((x) => x.id === id); return c ? { name: c.title, ref: c.kind } : null; }
    case "User": { const u = d.users.find((x) => x.id === id); return u ? { name: u.name, ref: u.role } : null; }
  }
}

/**
 * Works out the context from the URL. Detail pages can be addressed as
 * /direction-N/<section>/<id> or /direction-N/<section>?id=<id> (static export friendly).
 */
export function resolveContext(pathname: string, query: URLSearchParams | null, d: LiveData): AssistantContext {
  const A = baseOf(pathname);
  const rest = A ? pathname.slice(A.length) : pathname;
  const [section, segId] = rest.split("/").filter(Boolean);
  const type = section ? SECTIONS[section] : undefined;
  if (!type) return { kind: "portfolio" };
  const id = segId && !NOT_IDS.has(segId) ? decodeURIComponent(segId) : query?.get("id") ?? null;
  if (!id) return { kind: "portfolio" };
  const found = lookup(type, id, d);
  return found ? { kind: "record", type, id, ...found } : { kind: "portfolio" };
}
