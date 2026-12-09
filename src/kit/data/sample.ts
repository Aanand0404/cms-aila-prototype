import type { Approval, Company, ComplianceDoc, Contract, Notification, Student, User, Variation } from "./types";

/** Every record in this module is fictional sample data. Show SAMPLE_LABEL wherever data appears. */
export const SAMPLE_LABEL = "Sample data";
export const TODAY = "2026-12-04";

export const companies: Company[] = [
  { id: "c1", name: "Northwind Analytics", legalName: "Northwind Analytics Ltd", tier: "Platinum", sector: "Data science", contact: "Hannah Cole", compliance: "Compliant" },
  { id: "c2", name: "Brightwater Health", legalName: "Brightwater Health Services plc", tier: "Silver", sector: "Healthcare", contact: "Imran Aziz", compliance: "Expiring" },
  { id: "c3", name: "Fernhill Robotics", legalName: "Fernhill Robotics Ltd", tier: "Bronze", sector: "Engineering", contact: "Lucy Park", compliance: "Missing" },
  { id: "c4", name: "Quayside Legal", legalName: "Quayside Legal LLP", tier: "Silver", sector: "Legal services", contact: "Oliver Grant", compliance: "Compliant" },
  { id: "c5", name: "Larchmont Energy", legalName: "Larchmont Energy Group Ltd", tier: "Platinum", sector: "Energy", contact: "Sofia Rossi", compliance: "Compliant" },
  { id: "c6", name: "Kestrel Media", legalName: "Kestrel Media Studios Ltd", tier: "Bronze", sector: "Media", contact: "Ben Hughes", compliance: "Expiring" },
  { id: "c7", name: "Oakfield Finance", legalName: "Oakfield Finance Partners Ltd", tier: "Silver", sector: "Finance", contact: "Grace Lin", compliance: "Compliant" },
  { id: "c8", name: "Thames Biotech", legalName: "Thames Biotech Research Ltd", tier: "Platinum", sector: "Life sciences", contact: "Marcus Bell", compliance: "Compliant" },
];

const sNames: [string, string, string, Student["status"], Student["compliance"]][] = [
  ["Priya Shah", "MSc Data Science", "c1", "Active", "Compliant"],
  ["Tom Reid", "MEng Robotics", "c3", "Pending", "Missing"],
  ["Aisha Bello", "MSc Health Informatics", "c2", "Active", "Expiring"],
  ["James Whitaker", "LLM Commercial Law", "c4", "Active", "Compliant"],
  ["Chen Wei", "MSc Energy Systems", "c5", "Active", "Compliant"],
  ["Ella Murphy", "MA Digital Media", "c6", "Active", "Expiring"],
  ["Rohan Mehta", "MSc Finance", "c7", "Completed", "Compliant"],
  ["Sara Lindqvist", "MSc Biotechnology", "c8", "Active", "Compliant"],
  ["Kwame Mensah", "MSc Data Science", "c1", "Active", "Compliant"],
  ["Lily Evans", "MSc Health Informatics", "c2", "Pending", "Missing"],
  ["Noah Fischer", "MEng Robotics", "c3", "Withdrawn", "Missing"],
  ["Maya Patel", "MSc Finance", "c7", "Active", "Compliant"],
  ["Daniel Novak", "MSc Energy Systems", "c5", "Active", "Expiring"],
  ["Zara Ahmed", "MSc Biotechnology", "c8", "Active", "Compliant"],
  ["Harry Collins", "LLM Commercial Law", "c4", "Pending", "Compliant"],
  ["Isla Grant", "MA Digital Media", "c6", "Active", "Compliant"],
];

export const students: Student[] = sNames.map(([name, degree, companyId, status, compliance], i) => ({
  id: `s${i + 1}`,
  name,
  degree,
  companyId,
  status,
  compliance,
  email: `${name.toLowerCase().replace(/[^a-z]+/g, ".")}@ucl.ac.uk`,
  startDate: ["2026-09-28", "2026-10-05", "2026-07-01", "2026-11-02"][i % 4],
}));

export const contracts: Contract[] = [
  { id: "k1", ref: "FA-2026-014", title: "Northwind framework 2026 to 2028", type: "Framework Agreement", status: "Active", companyId: "c1", start: "2026-01-01", end: "2028-12-31", returned: false, value: 120000, owner: "Ellie Marsh" },
  { id: "k2", ref: "PD-2026-087", title: "Patient flow forecasting", type: "Project Description", status: "Pending signatures", companyId: "c2", start: "2026-10-01", end: "2027-01-20", returned: false, value: 18500, owner: "Daniel Okafor" },
  { id: "k3", ref: "SA-2026-231", title: "Student agreement: Tom Reid", type: "Student Agreement", status: "Issued", companyId: "c3", studentId: "s2", start: "2026-10-05", end: "2027-03-31", returned: true, value: 0, owner: "Daniel Okafor" },
  { id: "k4", ref: "PD-2026-090", title: "Contract clause extraction", type: "Project Description", status: "Active", companyId: "c4", start: "2026-06-01", end: "2026-12-31", returned: false, value: 22000, owner: "Ellie Marsh" },
  { id: "k5", ref: "FA-2025-006", title: "Larchmont framework renewal", type: "Framework Agreement", status: "Active", companyId: "c5", start: "2025-02-01", end: "2027-01-31", returned: false, value: 95000, owner: "Ravi Kumar" },
  { id: "k6", ref: "SA-2026-244", title: "Student agreement: Ella Murphy", type: "Student Agreement", status: "Signed", companyId: "c6", studentId: "s6", start: "2026-09-28", end: "2027-06-30", returned: false, value: 0, owner: "Sophie Turner" },
  { id: "k7", ref: "VA-2026-012", title: "Variation: extend Oakfield project", type: "Variation Agreement", status: "Draft", companyId: "c7", start: "2026-12-01", end: "2027-02-28", returned: false, value: 4000, owner: "Daniel Okafor" },
  { id: "k8", ref: "PD-2026-095", title: "Protein folding pipeline", type: "Project Description", status: "Active", companyId: "c8", start: "2026-08-15", end: "2027-08-14", returned: false, value: 41000, owner: "Ellie Marsh" },
  { id: "k9", ref: "SA-2026-250", title: "Student agreement: Lily Evans", type: "Student Agreement", status: "Draft", companyId: "c2", studentId: "s10", start: "2026-11-02", end: "2027-04-30", returned: true, value: 0, owner: "Sophie Turner" },
  { id: "k10", ref: "PD-2025-071", title: "Media archive tagging", type: "Project Description", status: "Completed", companyId: "c6", start: "2025-09-01", end: "2026-06-30", returned: false, value: 12000, owner: "Ravi Kumar" },
  { id: "k11", ref: "FA-2026-019", title: "Fernhill framework", type: "Framework Agreement", status: "Withdrawn", companyId: "c3", start: "2026-04-01", end: "2027-03-31", returned: false, value: 0, owner: "Ellie Marsh" },
  { id: "k12", ref: "PD-2026-101", title: "Grid demand model", type: "Project Description", status: "Active", companyId: "c5", start: "2026-07-01", end: "2027-01-15", returned: false, value: 27500, owner: "Daniel Okafor" },
];

export const variations: Variation[] = [
  { id: "v1", ref: "VR-031", contractId: "k4", change: "Extend end date by 8 weeks", status: "Requested", requested: "2026-11-28", by: "Daniel Okafor" },
  { id: "v2", ref: "VR-030", contractId: "k2", change: "Add second student to project", status: "Approved", requested: "2026-11-20", by: "Sophie Turner" },
  { id: "v3", ref: "VR-029", contractId: "k7", change: "Increase budget by £4,000", status: "Agreement issued", requested: "2026-11-12", by: "Daniel Okafor" },
  { id: "v4", ref: "VR-028", contractId: "k8", change: "Change supervisor contact", status: "Rejected", requested: "2026-11-03", by: "Ravi Kumar" },
  { id: "v5", ref: "VR-027", contractId: "k12", change: "Move start date to 1 August", status: "Requested", requested: "2026-12-02", by: "Ellie Marsh" },
];

export const complianceDocs: ComplianceDoc[] = [
  { id: "d1", title: "Right to work: Priya Shah", kind: "Right to work", subjectType: "Student", subjectId: "s1", status: "Valid", expires: "2028-09-30", uploaded: "2026-09-10" },
  { id: "d2", title: "DBS certificate: Tom Reid", kind: "DBS check", subjectType: "Student", subjectId: "s2", status: "Missing", expires: "", uploaded: "" },
  { id: "d3", title: "Right to work: Aisha Bello", kind: "Right to work", subjectType: "Student", subjectId: "s3", status: "Expiring", expires: "2026-12-22", uploaded: "2025-12-20" },
  { id: "d4", title: "Public liability insurance: Brightwater", kind: "Insurance", subjectType: "Company", subjectId: "c2", status: "Expiring", expires: "2026-12-31", uploaded: "2025-12-29" },
  { id: "d5", title: "Employer liability insurance: Fernhill", kind: "Insurance", subjectType: "Company", subjectId: "c3", status: "Missing", expires: "", uploaded: "" },
  { id: "d6", title: "Data processing agreement: Northwind", kind: "Data protection", subjectType: "Company", subjectId: "c1", status: "Valid", expires: "2027-11-30", uploaded: "2026-01-05" },
  { id: "d7", title: "NDA: Ella Murphy", kind: "NDA", subjectType: "Student", subjectId: "s6", status: "Expiring", expires: "2026-12-18", uploaded: "2026-01-12" },
  { id: "d8", title: "Health and safety policy: Kestrel", kind: "Health and safety", subjectType: "Company", subjectId: "c6", status: "Expired", expires: "2026-11-30", uploaded: "2025-11-28" },
  { id: "d9", title: "Right to work: Daniel Novak", kind: "Right to work", subjectType: "Student", subjectId: "s13", status: "Expiring", expires: "2027-01-02", uploaded: "2025-01-03" },
  { id: "d10", title: "Public liability insurance: Thames Biotech", kind: "Insurance", subjectType: "Company", subjectId: "c8", status: "Valid", expires: "2027-06-30", uploaded: "2026-06-25" },
];

export const approvals: Approval[] = [
  { id: "a1", title: "Project Description: Patient flow forecasting", kind: "Contract", refId: "k2", submittedBy: "Sophie Turner", submitted: "2026-12-01", status: "Awaiting review", due: "2026-12-05" },
  { id: "a2", title: "Variation VR-031: extend end date by 8 weeks", kind: "Variation", refId: "v1", submittedBy: "Daniel Okafor", submitted: "2026-11-28", status: "Awaiting review", due: "2026-12-04" },
  { id: "a3", title: "Insurance certificate: Brightwater Health", kind: "Compliance document", refId: "d4", submittedBy: "Imran Aziz (company)", submitted: "2026-12-02", status: "Awaiting review", due: "2026-12-09" },
  { id: "a4", title: "Framework Agreement: Thames Biotech 2027", kind: "Framework Agreement", refId: "k8", submittedBy: "Ellie Marsh", submitted: "2026-12-03", status: "Awaiting review", due: "2026-12-10" },
  { id: "a5", title: "Variation VR-027: move start date", kind: "Variation", refId: "v5", submittedBy: "Ellie Marsh", submitted: "2026-12-02", status: "Awaiting review", due: "2026-12-08" },
  { id: "a6", title: "Student Agreement: Tom Reid", kind: "Contract", refId: "k3", submittedBy: "Daniel Okafor", submitted: "2026-11-25", status: "Returned", due: "2026-11-29" },
  { id: "a7", title: "Project Description: Grid demand model", kind: "Contract", refId: "k12", submittedBy: "Ravi Kumar", submitted: "2026-11-18", status: "Approved", due: "2026-11-22" },
];

export const users: User[] = [
  { id: "u1", name: "Ellie Marsh", email: "e.marsh@ucl.ac.uk", role: "Admin", status: "Active", lastActive: "2026-12-04" },
  { id: "u2", name: "Daniel Okafor", email: "d.okafor@ucl.ac.uk", role: "SAT", status: "Active", lastActive: "2026-12-04" },
  { id: "u3", name: "Sophie Turner", email: "s.turner@ucl.ac.uk", role: "SAT", status: "Active", lastActive: "2026-12-03" },
  { id: "u4", name: "Ravi Kumar", email: "r.kumar@ucl.ac.uk", role: "SAT", status: "Active", lastActive: "2026-12-01" },
  { id: "u5", name: "Claire Dubois", email: "c.dubois@ucl.ac.uk", role: "Admin", status: "Active", lastActive: "2026-11-30" },
  { id: "u6", name: "Femi Adeyemi", email: "f.adeyemi@ucl.ac.uk", role: "SAT", status: "Invited", lastActive: "" },
  { id: "u7", name: "George Hall", email: "g.hall@ucl.ac.uk", role: "SAT", status: "Suspended", lastActive: "2026-09-14" },
];

export const notifications: Notification[] = [
  { id: "n1", title: "Variation VR-031 needs approval", body: "Daniel Okafor asked to extend Contract clause extraction by 8 weeks.", when: "2026-12-04T09:12:00Z", unread: true, href: "approvals" },
  { id: "n2", title: "Insurance expires in 27 days", body: "Brightwater Health public liability insurance expires on 31/12/2026.", when: "2026-12-04T08:00:00Z", unread: true, href: "compliance" },
  { id: "n3", title: "Student agreement returned", body: "SA-2026-231 for Tom Reid was returned: DBS certificate missing.", when: "2026-12-03T15:41:00Z", unread: true, href: "contracts?id=k3" },
  { id: "n4", title: "Contract signed", body: "Ella Murphy's student agreement is fully signed.", when: "2026-12-02T11:05:00Z", unread: false, href: "contracts?id=k6" },
  { id: "n5", title: "Bulk upload finished", body: "14 of 15 students imported. 1 row needs attention.", when: "2026-12-01T16:20:00Z", unread: false, href: "bulk-upload" },
];

export const byId = <T extends { id: string }>(list: T[], id: string) => list.find((x) => x.id === id);
export const companyName = (id: string) => byId(companies, id)?.name ?? "Unknown company";
export const studentName = (id?: string) => (id ? byId(students, id)?.name ?? "Unknown student" : "None");

/** Days from TODAY (sample "now") to an ISO date. */
export function daysUntil(iso: string): number {
  return Math.round((Date.parse(iso) - Date.parse(TODAY)) / 86400000);
}
/** F5 default: a contract is expiring in its last 60 days. */
export const isExpiring = (c: Contract) => ["Active", "Signed"].includes(c.status) && daysUntil(c.end) >= 0 && daysUntil(c.end) <= 60;

/** UK date format, e.g. 04/12/2026. */
export function ukDate(iso: string): string {
  if (!iso) return "None";
  const [y, m, d] = iso.slice(0, 10).split("-");
  return `${d}/${m}/${y}`;
}
export const gbp = (n: number) => (n ? `£${n.toLocaleString("en-GB")}` : "None");
