import { companies, contracts, students } from "./sample";
import type { Contract, Student } from "./types";

/**
 * Extra fields the real CMS shows (cms.aidaview.com), kept beside the shared sample data.
 * Everything here is fictional sample data.
 */
export const ORG = { name: "UCL Computer Science", initials: "UC", sub: "Placement contracts" };

export type Membership = "Bronze" | "Silver" | "Gold" | "Platinum";
export const MEMBERSHIPS: Membership[] = ["Bronze", "Silver", "Gold", "Platinum"];
export const COURSES = ["IXN", "IXN Pro"] as const;

export type CompanyFacts = {
  country: string; companyNumber: string; registeredOffice: string; signatory: string; designation: string;
  signatoryEmail: string; phoneCode: string; phone: string; course: (typeof COURSES)[number];
};

const offices = ["12 Finsbury Square, London EC2A 1AS", "4 Kings Parade, Cambridge CB2 1SJ", "Unit 7, Harwell Campus, Didcot OX11 0QX", "30 Fleet Street, London EC4Y 1AA", "1 Temple Way, Bristol BS2 0BY", "88 Wood Street, London EC2V 7RS", "21 St Andrew Square, Edinburgh EH2 1AF", "Wellcome Genome Campus, Hinxton CB10 1SA"];
const designations = ["Chief Executive Officer", "Head of Partnerships", "Chief Technology Officer", "Managing Partner", "Director of Operations", "Head of Studio", "Finance Director", "Head of Research"];

export const companyFacts: Record<string, CompanyFacts> = Object.fromEntries(
  companies.map((c, i) => [c.id, {
    country: i === 6 ? "Scotland" : "England and Wales",
    companyNumber: String(10457812 + i * 731).padStart(8, "0"),
    registeredOffice: offices[i % offices.length],
    signatory: c.contact,
    designation: designations[i % designations.length],
    signatoryEmail: `${c.contact.toLowerCase().replace(/[^a-z]+/g, ".")}@${c.name.split(" ")[0].toLowerCase()}.co.uk`,
    phoneCode: "+44",
    phone: `20 7946 0${String(100 + i * 37).slice(0, 3)}`,
    course: i % 3 === 2 ? "IXN Pro" : "IXN",
  }]),
);

/** Student status as the real Students list shows it. */
export type Placement = "Signed" | "Issued" | "Placed" | "No company yet" | "Draft";
const placements: Placement[] = ["Signed", "Issued", "Placed", "Signed", "Draft", "Placed", "Issued", "Signed"];

export function studentFacts(s: Student) {
  const i = Number(s.id.slice(1)) - 1;
  return {
    phone: `+44 7700 9${String(10000 + i * 4111).slice(-5)}`,
    studentId: String(24100000 + i * 3917),
    placement: (i === 11 ? "No company yet" : placements[i % placements.length]) as Placement,
  };
}

/** Placements for the student dialog: project descriptions and student agreements naming the student. */
export function placementsFor(s: Student): Contract[] {
  const own = contracts.filter((c) => c.studentId === s.id);
  return own.length ? own : contracts.filter((c) => c.type === "Project Description" && c.companyId === s.companyId).slice(0, 1);
}

export const contractStatusLabel = (s: Contract["status"]) => (s === "Pending signatures" ? "Pending Signatures" : s);

/** Signing progress for documents that go out for e-signature. */
export function signingFor(c: Contract): { university: boolean; organisation: boolean } | null {
  if (c.status === "Pending signatures") return { university: c.id === "k2", organisation: false };
  if (["Signed", "Active", "Completed"].includes(c.status)) return { university: true, organisation: true };
  return null;
}

export const ANNEXES = ["Annex A: UCL IXN Project Terms", "Annex B: UCL IXN Pro Terms", "Annex C: Friends of UCL Computer Science Programme Terms"];
export const TRACKS = ["IXN (non-employment)", "IXN Pro (internship)", "Employment"];
export const AGREEMENTS = ["2026: Friends of UCL (IXN + IXN Pro)", "2025: Friends of UCL (IXN)"];

/** Agreed deviations from the standard terms (the real Compliance register). */
export type Deviation = {
  id: string; companyId: string; instrument: string; clause: "Framework" | "Project"; topic: string; standard: string;
  deviation: string; rule: string; approvedBy: string; tier: "sat" | "admin"; date: string;
};

export const deviations: Deviation[] = [
  { id: "dv1", companyId: "c1", instrument: "VA-2026-004", clause: "Framework", topic: "Liability cap", standard: "Capped at fees paid in the previous 12 months", deviation: "Capped at £250,000", rule: "Liability: cap up to £250k (v9 2025-02-26)", approvedBy: "Ellie Marsh (University Admin)", tier: "admin", date: "2026-11-26" },
  { id: "dv2", companyId: "c2", instrument: "PD-2026-087", clause: "Project", topic: "Intellectual property", standard: "Student owns IP in their own work", deviation: "Company licence to project outputs for 3 years", rule: "IP: licence up to 5 years (v9 2025-02-26)", approvedBy: "Daniel Okafor (Strategic Alliance Team)", tier: "sat", date: "2026-11-19" },
  { id: "dv3", companyId: "c4", instrument: "PD-2026-090", clause: "Project", topic: "Confidentiality period", standard: "3 years after the project ends", deviation: "5 years after the project ends", rule: "Confidentiality: up to 5 years (v9 2025-02-26)", approvedBy: "Sophie Turner (Strategic Alliance Team)", tier: "sat", date: "2026-11-07" },
  { id: "dv4", companyId: "c5", instrument: "FA-2025-006", clause: "Framework", topic: "Governing law", standard: "England and Wales", deviation: "England and Wales, with Scottish arbitration seat", rule: "—", approvedBy: "Claire Dubois (University Admin)", tier: "admin", date: "2026-10-21" },
  { id: "dv5", companyId: "c7", instrument: "VA-2026-012", clause: "Project", topic: "Working hours", standard: "Up to 35 hours a week", deviation: "Up to 37.5 hours a week", rule: "Hours: up to 37.5 (v9 2025-02-26)", approvedBy: "Daniel Okafor (Strategic Alliance Team)", tier: "sat", date: "2026-10-02" },
  { id: "dv6", companyId: "c8", instrument: "PD-2026-095", clause: "Project", topic: "Publication delay", standard: "Up to 30 days review before publishing", deviation: "Up to 60 days review before publishing", rule: "Publication: up to 90 days (v9 2025-02-26)", approvedBy: "Ellie Marsh (University Admin)", tier: "admin", date: "2026-09-15" },
];

/** Deviation details for each approval in the sample store; "higher" means it waits on a higher tier. */
export const approvalDetail: Record<string, { companyId: string; instrument: string; clause: "Framework" | "Project"; topic: string; standard: string; proposed: string; higher?: boolean }> = {
  a1: { companyId: "c2", instrument: "PD-2026-087", clause: "Project", topic: "Intellectual property", standard: "Student owns IP in their own work", proposed: "Company owns project outputs outright" },
  a2: { companyId: "c4", instrument: "VR-031", clause: "Project", topic: "End date", standard: "End date as issued", proposed: "Extend end date by 8 weeks" },
  a3: { companyId: "c2", instrument: "FA-2026-021", clause: "Framework", topic: "Insurance", standard: "Public liability of £5m", proposed: "Public liability of £2m" },
  a4: { companyId: "c8", instrument: "FA-2027-001", clause: "Framework", topic: "Liability cap", standard: "Capped at fees paid in the previous 12 months", proposed: "Uncapped liability for data breaches", higher: true },
  a5: { companyId: "c5", instrument: "VR-027", clause: "Project", topic: "Start date", standard: "Start date as issued", proposed: "Move start date to 1 August" },
  a6: { companyId: "c3", instrument: "SA-2026-231", clause: "Project", topic: "Confidentiality", standard: "3 years after the project ends", proposed: "Perpetual confidentiality" },
  a7: { companyId: "c5", instrument: "PD-2026-101", clause: "Project", topic: "Working hours", standard: "Up to 35 hours a week", proposed: "Up to 37.5 hours a week" },
};

/** Field variations change dates, hours, location or contacts; agreements change contract terms. */
export const variationKind: Record<string, "Field" | "Agreement"> = { v1: "Field", v2: "Agreement", v3: "Agreement", v4: "Field", v5: "Field" };

export type UploadKind = "framework" | "project" | "student";
export const UPLOAD_KINDS: { kind: UploadKind; label: string; singular: string }[] = [
  { kind: "framework", label: "Framework Agreements", singular: "framework agreements" },
  { kind: "project", label: "Project Descriptions", singular: "project descriptions" },
  { kind: "student", label: "Student Agreements", singular: "student agreements" },
];
export const uploadHistory = [
  { id: "bu1", kind: "Student Agreements", file: "ixn-students-autumn-2026.csv", rows: 15, created: 14, by: "Ellie Marsh", when: "2026-12-01T16:20:00Z" },
  { id: "bu2", kind: "Project Descriptions", file: "projects-term1.xlsx", rows: 9, created: 9, by: "Daniel Okafor", when: "2026-11-18T10:02:00Z" },
];

export const companyCounts = (companyId: string) => ({
  frameworks: contracts.filter((c) => c.companyId === companyId && c.type === "Framework Agreement").length,
  projects: contracts.filter((c) => c.companyId === companyId && c.type === "Project Description").length,
  students: students.filter((s) => s.companyId === companyId).length,
});

export const USER_ROLES = ["University Admin", "Strategic Alliance Team", "Organisation Supervisor", "Student"] as const;
export const userRoleLabel = (r: string) => (r === "Admin" ? "University Admin" : r === "SAT" ? "Strategic Alliance Team" : r);
