/**
 * Record timelines (fictional sample data). Direction 1 shows them as a record timeline; Direction 2
 * shows only the entries after LAST_VISIT ("what changed since you last looked") first.
 */
export type HistoryEvent = {
  id: string;
  /** Student (s*), company (c*) or contract (k*) id. */
  recordId: string;
  /** ISO date-time. */
  when: string;
  who: string;
  what: string;
  /** For field changes: shown as a redline from, to. */
  field?: string;
  from?: string;
  to?: string;
};

/** When the signed-in user last opened these records (sample). */
export const LAST_VISIT = "2026-11-30T17:00:00Z";

export const history: HistoryEvent[] = [
  { id: "h1", recordId: "c2", when: "2026-12-02T10:14:00Z", who: "Imran Aziz (company)", what: "Uploaded an insurance certificate", field: "Public liability", from: "£5m", to: "£2m" },
  { id: "h2", recordId: "c2", when: "2026-12-01T09:30:00Z", who: "Sophie Turner", what: "Submitted Project Description PD-2026-087 for approval" },
  { id: "h3", recordId: "c2", when: "2026-11-18T14:02:00Z", who: "Daniel Okafor", what: "Changed the main contact", field: "Contact", from: "Rachel Moss", to: "Imran Aziz" },
  { id: "h4", recordId: "c2", when: "2025-12-29T11:00:00Z", who: "Imran Aziz (company)", what: "Uploaded public liability insurance" },
  { id: "h5", recordId: "s2", when: "2026-12-03T15:41:00Z", who: "Daniel Okafor", what: "Returned student agreement SA-2026-231", field: "Agreement status", from: "Issued", to: "Returned" },
  { id: "h6", recordId: "s2", when: "2026-11-26T08:50:00Z", who: "Ellie Marsh", what: "Requested a DBS certificate" },
  { id: "h7", recordId: "s2", when: "2026-10-05T09:00:00Z", who: "Ellie Marsh", what: "Created the student record" },
  { id: "h8", recordId: "s3", when: "2026-12-01T12:20:00Z", who: "AILA", what: "Flagged right to work expiring", field: "Right to work", from: "Valid", to: "Expiring 22/12/2026" },
  { id: "h9", recordId: "s3", when: "2026-09-28T09:00:00Z", who: "Sophie Turner", what: "Started placement at Brightwater Health" },
  { id: "h10", recordId: "k4", when: "2026-11-28T16:05:00Z", who: "Daniel Okafor", what: "Requested variation VR-031", field: "End date", from: "31/12/2026", to: "25/02/2027" },
  { id: "h11", recordId: "k4", when: "2026-06-01T09:00:00Z", who: "Ellie Marsh", what: "Contract became active" },
  { id: "h12", recordId: "k12", when: "2026-12-02T11:45:00Z", who: "Ellie Marsh", what: "Requested variation VR-027", field: "Start date", from: "01/07/2026", to: "01/08/2026" },
  { id: "h13", recordId: "k12", when: "2026-11-22T10:10:00Z", who: "Claire Dubois", what: "Approved Project Description PD-2026-101" },
  { id: "h14", recordId: "c4", when: "2026-11-28T16:05:00Z", who: "Daniel Okafor", what: "Requested variation VR-031 on PD-2026-090" },
  { id: "h15", recordId: "c4", when: "2026-11-07T13:30:00Z", who: "Sophie Turner", what: "Agreed a confidentiality deviation", field: "Confidentiality", from: "3 years", to: "5 years" },
];

/** Newest first. */
export const historyFor = (recordId: string) =>
  history.filter((h) => h.recordId === recordId).sort((a, b) => b.when.localeCompare(a.when));

export const changedSinceLastVisit = (recordId: string) => historyFor(recordId).filter((h) => h.when > LAST_VISIT);
