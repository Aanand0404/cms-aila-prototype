"use client";
import Link from "next/link";
import { useMemo } from "react";
import { ArrowRight } from "lucide-react";
import { historyFor } from "@/kit/data/history";
import { companyName, daysUntil, gbp, isExpiring, studentName, ukDate } from "@/kit/data/sample";
import { useStore } from "@/kit/data/store";
import { ButtonLink } from "@/kit/ui/Button";
import type { Contract } from "@/kit/data/types";
import { d3Href } from "../../links";
import { RecordLayout } from "../RecordLayout";

const link = "text-primary underline underline-offset-4";

/** Contract record. The primary action appears only when a decision on this contract is waiting. */
export function ContractRecord({ k }: { k: Contract }) {
  const allVariations = useStore((s) => s.variations);
  const allApprovals = useStore((s) => s.approvals);
  const variations = useMemo(() => allVariations.filter((v) => v.contractId === k.id), [allVariations, k.id]);
  const approvals = useMemo(() => allApprovals.filter((a) => a.refId === k.id || variations.some((v) => v.id === a.refId)), [allApprovals, k.id, variations]);
  const waiting = approvals.find((a) => a.status === "Awaiting review");
  const openVariation = variations.find((v) => v.status === "Requested");

  let summary = "Nothing needs you on this contract.";
  if (waiting) summary = `${waiting.title} is waiting for a decision.`;
  else if (isExpiring(k)) summary = `Ends on ${ukDate(k.end)}, in ${daysUntil(k.end)} days. Start a variation if the placement should continue.`;
  else if (k.status === "Pending signatures") summary = "Waiting for signatures. I will tell you when both sides have signed.";
  if (openVariation && !waiting) summary += ` ${openVariation.ref} is open: ${openVariation.change}.`;

  return (
    <RecordLayout
      crumbs={[{ label: "Contracts", href: d3Href("contracts") }, { label: k.ref }]}
      title={k.title}
      sub={`${k.ref}, ${k.type}`}
      action={waiting && <ButtonLink href={d3Href("approvals", waiting.id)} icon={ArrowRight}>Review the approval</ButtonLink>}
      summary={summary}
      events={historyFor(k.id)}
      facts={[
        ["Company", <Link key="c" href={d3Href("companies", k.companyId)} className={link}>{companyName(k.companyId)}</Link>],
        ["Student", k.studentId ? <Link key="s" href={d3Href("students", k.studentId)} className={link}>{studentName(k.studentId)}</Link> : "None"],
        ["Status", k.status],
        ["Owner", k.owner],
        ["Runs", `${ukDate(k.start)} to ${ukDate(k.end)}`],
        ["Value", gbp(k.value)],
      ]}
      related={[
        { title: "Variations", items: variations.map((v) => ({ id: v.id, label: `${v.ref}: ${v.change}`, status: v.status })) },
        { title: "Approvals", items: approvals.map((a) => ({ id: a.id, label: a.title, href: d3Href("approvals", a.id), status: a.status })) },
      ]}
    />
  );
}
