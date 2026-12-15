import { TODAY } from "@/kit/data/sample";
import type { Note } from "./types";

/** Date-time a number of days before the sample "today", at a UK 24-hour time (stored as UTC). */
function at(daysAgo: number, time: string): string {
  const d = new Date(`${TODAY}T${time}:00Z`);
  d.setUTCDate(d.getUTCDate() - daysAgo);
  return d.toISOString();
}

const BOTH: Note["roles"] = ["Admin", "SAT"];

/**
 * Fictional sample notifications. Admin (Ellie Marsh) sees organisation-wide work and system items;
 * the Strategic Advisor (Daniel Okafor) sees approvals, returns, expiries and mentions on his own records.
 */
export const NOTES: Note[] = [
  { id: "n1", type: "approval", title: "Variation VR-031 is waiting for your approval", body: "Daniel Okafor asked to extend an end date by 8 weeks. Submitted on 28/11/2026, waiting for review.", when: at(0, "09:12"), unread: true, href: "approvals?id=a2", action: "Review approval", roles: ["Admin"] },
  { id: "n2", type: "approval", title: "Project Description PD-2026-087 needs approval", body: "Sophie Turner submitted Patient flow forecasting for Brightwater Health on 01/12/2026.", when: at(0, "08:40"), unread: true, href: "approvals?id=a1", action: "Review approval", roles: BOTH },
  { id: "n3", type: "compliance", title: "Employer liability insurance missing: Fernhill Robotics", body: "Fernhill Robotics has a placed student but no valid employer liability insurance on file.", when: at(0, "08:00"), unread: true, href: "companies?id=c3", action: "Open company", roles: ["Admin"] },
  { id: "n4", type: "return", title: "Student agreement SA-2026-231 returned to you", body: "Ellie Marsh returned Tom Reid's agreement: the DBS certificate is missing.", when: at(1, "15:41"), unread: true, href: "contracts?id=k3", action: "Open contract", roles: ["SAT"] },
  { id: "n5", type: "mention", title: "Sophie Turner mentioned you on PD-2026-087", body: "\u201cCan you confirm the Brightwater budget before I send this for signature?\u201d", when: at(1, "14:05"), unread: true, href: "contracts?id=k2", action: "Open contract", roles: BOTH },
  { id: "n6", type: "expiring", title: "Contract clause extraction ends on 31/12/2026", body: "PD-2026-090 with Quayside Legal ends soon. Renew it or let it close.", when: at(1, "07:30"), unread: true, href: "contracts?id=k4", action: "Open contract", roles: ["Admin"] },
  { id: "n7", type: "expiring", title: "Patient flow forecasting ends on 20/01/2027", body: "PD-2026-087 with Brightwater Health ends soon. You own this contract.", when: at(1, "07:30"), unread: true, href: "contracts?id=k2", action: "Open contract", roles: ["SAT"] },
  { id: "n8", type: "approval", title: "Insurance certificate for Brightwater Health needs checking", body: "Imran Aziz uploaded a new public liability certificate. It has not been checked yet.", when: at(2, "16:20"), unread: true, href: "approvals?id=a3", action: "Review approval", roles: BOTH },
  { id: "n9", type: "compliance", title: "Right to work expiring: Aisha Bello", body: "Aisha Bello's right to work document expires on 22/12/2026. Ask for an updated copy.", when: at(2, "09:00"), unread: false, href: "students?id=s3", action: "Open student", roles: BOTH },
  { id: "n10", type: "return", title: "Student agreement SA-2026-250 returned to Sophie Turner", body: "Lily Evans' agreement was returned for a corrected start date.", when: at(2, "11:15"), unread: false, href: "contracts?id=k9", action: "Open contract", roles: ["Admin"] },
  { id: "n11", type: "mention", title: "Ravi Kumar mentioned you on Larchmont framework renewal", body: "\u201cEllie, are we renewing on the same terms for 2027?\u201d", when: at(3, "10:22"), unread: false, href: "contracts?id=k5", action: "Open contract", roles: ["Admin"] },
  { id: "n12", type: "system", title: "Bulk upload finished: 14 of 15 students imported", body: "1 row needs attention: the email address for row 9 is not valid.", when: at(3, "16:20"), unread: false, href: "bulk-upload", action: "Open upload", roles: ["Admin"] },
  { id: "n13", type: "system", title: "Femi Adeyemi has not accepted their invitation", body: "The Strategic Advisor invitation is still open. Resend it or remove the user.", when: at(4, "09:05"), unread: false, href: "users", action: "Open users", roles: ["Admin"] },
  { id: "n14", type: "approval", title: "Grid demand model approved", body: "PD-2026-101 with Larchmont Energy was approved by Ravi Kumar.", when: at(4, "13:48"), unread: false, href: "contracts?id=k12", action: "Open contract", roles: ["SAT"] },
  { id: "n15", type: "system", title: "Planned maintenance on Saturday from 07:00 to 09:00 UTC", body: "The CMS will be read-only while the update is applied. No action needed.", when: at(5, "12:00"), unread: false, href: "", action: "Open dashboard", roles: BOTH },
  { id: "n16", type: "compliance", title: "Health and safety policy expiring: Kestrel Media", body: "Kestrel Media's policy needs renewing. Ella Murphy is placed there.", when: at(6, "08:00"), unread: false, href: "companies?id=c6", action: "Open company", roles: ["Admin"] },
];
