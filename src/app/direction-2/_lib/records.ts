import type { Contract } from "@/kit/data/types";
import { byId, companies, companyName, complianceDocs, contracts as seedContracts, gbp, students, studentName, ukDate } from "@/kit/data/sample";
import { companyFacts, contractStatusLabel, placementsFor, studentFacts } from "@/kit/data/cms";
import { BASE } from "./queue";

export type Section = "students" | "companies" | "contracts";
export type Item = { id: string; title: string; meta: string; status: string; href: string };
export type Fact = { label: string; value: string };
export type Related = { label: string; items: Item[] };
/** A field the user may update on the record page (front end only). */
export type Editable = { key: string; label: string; kind: "email" | "text"; value: string };
export type Full = { item: Item; facts: Fact[]; related: Related[]; editable: Editable[] };

export const SECTIONS: Record<Section, { label: string; singular: string }> = {
  students: { label: "Students", singular: "student" },
  companies: { label: "Companies", singular: "company" },
  contracts: { label: "Contracts", singular: "contract" },
};

const href = (s: Section, id: string) => `${BASE}/${s}/?id=${id}`;

/** Ids are prefixed by kind in the sample data: s = student, c = company, k = contract. */
export const sectionOf = (id: string): Section => (id.startsWith("s") ? "students" : id.startsWith("c") ? "companies" : "contracts");

export function recordLink(id: string, contracts?: Contract[]): { title: string; href: string } {
  const section = sectionOf(id);
  const title =
    section === "students" ? studentName(id) : section === "companies" ? companyName(id) : byId(contracts ?? seedContracts, id)?.ref ?? id;
  return { title, href: href(section, id) };
}

export function listOf(section: Section, contracts: Contract[]): Item[] {
  if (section === "students")
    return students.map((s) => ({ id: s.id, title: s.name, meta: `${s.degree} · ${companyName(s.companyId)}`, status: s.compliance, href: href("students", s.id) }));
  if (section === "companies")
    return companies.map((c) => ({ id: c.id, title: c.name, meta: `${c.sector} · ${c.tier}`, status: c.compliance, href: href("companies", c.id) }));
  return contracts.map(contractItem);
}

const contractItem = (k: Contract): Item => ({
  id: k.id, title: `${k.ref}: ${k.title}`, meta: `${k.type} · ${companyName(k.companyId)}`, status: contractStatusLabel(k.status), href: href("contracts", k.id),
});

const docsFor = (subjectId: string): Item[] =>
  complianceDocs.filter((d) => d.subjectId === subjectId).map((d) => ({
    id: d.id, title: d.title, meta: d.expires ? `Expires ${ukDate(d.expires)}` : "Not on file", status: d.status, href: "",
  }));

export function fullRecord(section: Section, id: string, contracts: Contract[], edits: Record<string, string> = {}): Full | null {
  if (section === "students") {
    const s = byId(students, id);
    if (!s) return null;
    const f = studentFacts(s);
    const email = edits.email ?? s.email;
    return {
      item: listOf("students", contracts).find((i) => i.id === id)!,
      facts: [
        { label: "Email", value: email }, { label: "Phone", value: f.phone }, { label: "Student ID", value: f.studentId },
        { label: "Degree", value: s.degree }, { label: "Company", value: companyName(s.companyId) },
        { label: "Placement", value: f.placement }, { label: "Start date", value: ukDate(s.startDate) }, { label: "Status", value: s.status },
      ],
      related: [
        { label: "Contracts", items: placementsFor(s).map(contractItem) },
        { label: "Compliance documents", items: docsFor(s.id) },
      ],
      editable: [{ key: "email", label: "Email", kind: "email", value: email }],
    };
  }
  if (section === "companies") {
    const c = byId(companies, id);
    if (!c) return null;
    const f = companyFacts[c.id];
    const contact = edits.contact ?? c.contact;
    return {
      item: listOf("companies", contracts).find((i) => i.id === id)!,
      facts: [
        { label: "Legal name", value: c.legalName }, { label: "Main contact", value: contact }, { label: "Sector", value: c.sector },
        { label: "Tier", value: c.tier }, { label: "Company number", value: f.companyNumber }, { label: "Registered office", value: f.registeredOffice },
        { label: "Signatory", value: `${f.signatory}, ${f.designation}` }, { label: "Country", value: f.country },
      ],
      related: [
        { label: "Contracts", items: contracts.filter((k) => k.companyId === c.id).map(contractItem) },
        { label: "Students", items: students.filter((s) => s.companyId === c.id).map((s) => ({ id: s.id, title: s.name, meta: s.degree, status: s.compliance, href: href("students", s.id) })) },
        { label: "Compliance documents", items: docsFor(c.id) },
      ],
      editable: [{ key: "contact", label: "Main contact", kind: "text", value: contact }],
    };
  }
  const k = byId(contracts, id);
  if (!k) return null;
  const company = byId(companies, k.companyId);
  return {
    item: contractItem(k),
    facts: [
      { label: "Type", value: k.type }, { label: "Company", value: companyName(k.companyId) }, { label: "Student", value: studentName(k.studentId) },
      { label: "Start", value: ukDate(k.start) }, { label: "End", value: ukDate(k.end) }, { label: "Value", value: gbp(k.value) }, { label: "Owner", value: k.owner },
    ],
    related: [
      { label: "Company", items: company ? [{ id: company.id, title: company.name, meta: company.sector, status: company.compliance, href: href("companies", company.id) }] : [] },
    ],
    editable: [],
  };
}
