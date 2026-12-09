export type Tier = "Bronze" | "Silver" | "Platinum";
export type ContractType = "Framework Agreement" | "Project Description" | "Student Agreement" | "Variation Agreement";
export type ContractStatus = "Draft" | "Issued" | "Pending signatures" | "Signed" | "Active" | "Completed" | "Withdrawn";

export type Student = { id: string; name: string; email: string; degree: string; companyId: string; status: "Active" | "Pending" | "Completed" | "Withdrawn"; compliance: "Compliant" | "Expiring" | "Missing"; startDate: string };
export type Company = { id: string; name: string; legalName: string; tier: Tier; sector: string; contact: string; compliance: "Compliant" | "Expiring" | "Missing" };
export type Contract = { id: string; ref: string; title: string; type: ContractType; status: ContractStatus; companyId: string; studentId?: string; start: string; end: string; returned: boolean; value: number; owner: string };
export type Variation = { id: string; ref: string; contractId: string; change: string; status: "Requested" | "Approved" | "Agreement issued" | "Rejected"; requested: string; by: string };
export type ComplianceDoc = { id: string; title: string; kind: string; subjectType: "Student" | "Company"; subjectId: string; status: "Valid" | "Expiring" | "Expired" | "Missing"; expires: string; uploaded: string };
export type Approval = { id: string; title: string; kind: "Contract" | "Variation" | "Compliance document" | "Framework Agreement"; refId: string; submittedBy: string; submitted: string; status: "Awaiting review" | "Approved" | "Returned"; due: string };
export type User = { id: string; name: string; email: string; role: "Admin" | "SAT" | "Organisation Supervisor" | "Student"; status: "Active" | "Invited" | "Suspended"; lastActive: string };
export type Notification = { id: string; title: string; body: string; when: string; unread: boolean; href: string };
