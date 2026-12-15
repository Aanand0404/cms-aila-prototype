import { Building2, FileSignature, GraduationCap, Home, ShieldCheck, Upload, Users, CheckSquare } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { complianceDocs, variations } from "@/kit/data/sample";

/** Every Direction 3 link is built here so the static-export convention (/section/?id=) lives in one place. */
export const D3 = "/direction-3";

export type Section = "approvals" | "students" | "companies" | "contracts" | "compliance" | "upload" | "users";

export const d3Href = (section?: Section, id?: string) =>
  section ? `${D3}/${section}/${id ? `?id=${id}` : ""}` : `${D3}/`;

export type Screen = { section?: Section; label: string; hint: string; icon: LucideIcon; adminOnly?: boolean };

/** Screens the palette can open. Users is Admin only (roles and permissions are unchanged). */
export const SCREENS: Screen[] = [
  { label: "Morning briefing", hint: "Home", icon: Home },
  { section: "approvals", label: "Approvals", hint: "Approve or return", icon: CheckSquare },
  { section: "students", label: "Students", hint: "List", icon: GraduationCap },
  { section: "companies", label: "Companies", hint: "List", icon: Building2 },
  { section: "contracts", label: "Contracts", hint: "List", icon: FileSignature },
  { section: "compliance", label: "Compliance", hint: "Documents and gaps", icon: ShieldCheck },
  { section: "upload", label: "Upload", hint: "Import or add a document", icon: Upload },
  { section: "users", label: "Users", hint: "Admin only", icon: Users, adminOnly: true },
];

/** Where an approval's subject lives: variations open their contract, documents open their owner. */
export function refHref(refId: string): string | undefined {
  if (refId.startsWith("k")) return d3Href("contracts", refId);
  if (refId.startsWith("c")) return d3Href("companies", refId);
  if (refId.startsWith("s")) return d3Href("students", refId);
  if (refId.startsWith("v")) {
    const v = variations.find((x) => x.id === refId);
    return v ? d3Href("contracts", v.contractId) : undefined;
  }
  const d = complianceDocs.find((x) => x.id === refId);
  if (d) return d3Href(d.subjectType === "Student" ? "students" : "companies", d.subjectId);
  return undefined;
}
