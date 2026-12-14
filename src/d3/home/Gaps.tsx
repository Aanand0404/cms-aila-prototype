"use client";
import { useState } from "react";
import Link from "next/link";
import { complianceDocs, daysUntil, ukDate } from "@/kit/data/sample";
import { Status } from "@/kit/ui/Status";
import { useToast } from "@/kit/ui/Toast";
import type { ComplianceDoc } from "@/kit/data/types";
import { d3Href } from "../links";
import { InlineAction } from "../ui/InlineAction";
import { MemoItem, MemoSection } from "./MemoSection";
import { say } from "./Decisions";

const rank = { Missing: 0, Expired: 1, Expiring: 2, Valid: 3 } as const;

export const gapDocs = () =>
  complianceDocs
    .filter((d) => d.status === "Missing" || d.status === "Expired" || (d.status === "Expiring" && daysUntil(d.expires) <= 30))
    .sort((a, b) => rank[a.status] - rank[b.status] || a.expires.localeCompare(b.expires));

function sentence(d: ComplianceDoc) {
  if (d.status === "Missing") return "is missing.";
  if (d.status === "Expired") return `expired on ${ukDate(d.expires)}.`;
  return `expires on ${ukDate(d.expires)}.`;
}

/** Compliance documents that are missing, expired or expiring within 30 days, worst first. */
export function Gaps() {
  const toast = useToast();
  const [requested, setRequested] = useState<string[]>([]);
  const gaps = gapDocs();
  const missing = gaps.filter((d) => d.status !== "Expiring").length;

  const intro = gaps.length
    ? `${say(gaps.length)} compliance documents need attention: ${say(missing).toLowerCase()} missing or expired, the rest expiring within 30 days. Requesting a document emails the student or company contact.`
    : "Every compliance document is in date.";

  return (
    <MemoSection id="d3-gaps" title="Compliance gaps" intro={intro}>
      {gaps.map((d) => {
        const [doc, owner] = d.title.split(": ");
        const href = d3Href(d.subjectType === "Student" ? "students" : "companies", d.subjectId);
        return (
          <MemoItem
            key={d.id}
            done={requested.includes(d.id) ? <Status status="Requested" tone="info" /> : undefined}
            actions={<InlineAction label={`Request ${d.title}`} onClick={() => { setRequested((r) => [...r, d.id]); toast.success(`Request sent for ${d.title}`); }}>Request</InlineAction>}
          >
            <Link href={href} className="font-semibold text-heading underline-offset-4 hover:underline">{owner}</Link>: {/^[A-Z][a-z]/.test(doc) ? doc[0].toLowerCase() + doc.slice(1) : doc} {sentence(d)}
          </MemoItem>
        );
      })}
    </MemoSection>
  );
}
