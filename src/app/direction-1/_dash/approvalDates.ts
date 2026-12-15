import { approvalDetail } from "@/kit/data/cms";
import { history } from "@/kit/data/history";
import type { Approval } from "@/kit/data/types";

/**
 * The date an approval was decided, read from the shared history log (an event whose text names the
 * instrument, e.g. "Approved Project Description PD-2026-101"). Empty when the log has no such event.
 */
export function decidedOn(a: Approval): string {
  if (a.status === "Awaiting review") return "";
  const ref = approvalDetail[a.id]?.instrument;
  const verb = a.status === "Approved" ? "Approved" : "Returned";
  const ev = ref ? history.find((h) => h.what.startsWith(verb) && h.what.includes(ref)) : undefined;
  return ev ? ev.when.slice(0, 10) : "";
}
