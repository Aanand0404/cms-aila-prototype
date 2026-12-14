/** Two-line row copy for each approval: a short title and the change in plain words (old value to new value). */
export type ApprovalSummary = { title: string; what: string; from: string; to: string };

export const approvalSummary: Record<string, ApprovalSummary> = {
  a1: { title: "IP: Patient flow forecasting", what: "IP owner", from: "Student", to: "Company" },
  a2: { title: "Extend end date by 8 weeks", what: "End date", from: "as issued", to: "+8 weeks" },
  a3: { title: "Insurance: Brightwater Health", what: "Public liability", from: "£5m", to: "£2m" },
  a4: { title: "Liability cap: Thames Biotech 2027", what: "Data breach liability", from: "Capped", to: "Uncapped" },
  a5: { title: "Move start date", what: "Start date", from: "as issued", to: "1 August" },
  a6: { title: "Confidentiality: Tom Reid", what: "Confidentiality", from: "3 years", to: "Perpetual" },
  a7: { title: "Working hours: Grid demand model", what: "Weekly hours", from: "35", to: "37.5" },
};
