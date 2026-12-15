"use client";
import { useState } from "react";
import Link from "next/link";
import { approvalDetail } from "@/kit/data/cms";
import { assessments } from "@/kit/data/assessments";
import { companyName } from "@/kit/data/sample";
import { Status } from "@/kit/ui/Status";
import { ConfirmDialog } from "@/kit/ui/Dialog";
import { useToast } from "@/kit/ui/Toast";
import type { Approval } from "@/kit/data/types";
import { decide, dueText, useApprovalQueue } from "../data/approvals";
import { d3Href } from "../links";
import { InlineAction } from "../ui/InlineAction";
import { Redline } from "../ui/Redline";
import { MemoItem, MemoSection } from "./MemoSection";

const firstSentence = (s: string) => s.split(/(?<=\.)\s/)[0];
const words = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
export const say = (n: number) => words[n] ?? String(n);

/** Decisions waiting on the user, each with AILA's view and the one inline action AILA recommends. */
export function Decisions() {
  const { waiting, higher, decided } = useApprovalQueue();
  const [mine, setMine] = useState<string[]>([]);
  const toast = useToast();
  const [returning, setReturning] = useState<Approval | null>(null);
  const items = [...waiting, ...decided.filter((a) => mine.includes(a.id))];
  const act = (a: Approval, status: "Approved" | "Returned") => { setMine((m) => [...m, a.id]); decide(a, status); toast.success(`${status}: ${a.title}`); };
  const soon = waiting.filter((a) => /today|tomorrow|overdue/.test(dueText(a.due))).length;

  const intro = waiting.length
    ? `${say(waiting.length)} decision${waiting.length === 1 ? " is" : "s are"} waiting for you${soon ? `, ${say(soon).toLowerCase()} of them due by tomorrow` : ""}. I have checked each one against the approved-deviation rules.`
    : "Nothing is waiting for your decision. Well done.";

  return (
    <MemoSection id="d3-decisions" title="Decisions" intro={intro}>
      {items.map((a) => {
        const d = approvalDetail[a.id];
        const ai = assessments[a.id];
        const done = a.status !== "Awaiting review";
        return (
          <MemoItem
            key={a.id}
            done={done ? <Status status={a.status} /> : undefined}
            actions={
              <>
                {ai?.recommendation === "Approve" ? (
                  <InlineAction label={`Approve ${a.title}`} onClick={() => act(a, "Approved")}>Approve</InlineAction>
                ) : (
                  <InlineAction label={`Return ${a.title}`} onClick={() => setReturning(a)}>Return</InlineAction>
                )}
                <InlineAction href={d3Href("approvals", a.id)} label={`Review ${a.title}`}>Review</InlineAction>
              </>
            }
          >
            <Link href={d3Href("approvals", a.id)} className="font-semibold text-heading underline-offset-4 hover:underline">{a.title}</Link>
            {d && (/as issued$/.test(d.standard) ? <> from {companyName(d.companyId)}.</> : <> from {companyName(d.companyId)}: {d.topic.toLowerCase()} <Redline from={d.standard} to={d.proposed} />.</>)}{" "}
            <span className="text-muted">{done ? "Decided this morning." : `${dueText(a.due)[0].toUpperCase()}${dueText(a.due).slice(1)}.`}</span>{" "}
            {ai && !done && <>I recommend you <strong>{ai.recommendation.toLowerCase()}</strong> it: {firstSentence(ai.why).replace(/^./, (c) => c.toLowerCase())}</>}
          </MemoItem>
        );
      })}
      {higher.map((a) => (
        <MemoItem key={a.id} done={<Status status="Waiting on higher tier" tone="neutral" />}>
          <Link href={d3Href("approvals", a.id)} className="font-semibold text-heading underline-offset-4 hover:underline">{a.title}</Link> is with a higher tier. Nothing for you to do.
        </MemoItem>
      ))}
      <ConfirmDialog
        open={!!returning}
        onClose={() => setReturning(null)}
        title={`Return ${returning?.title ?? ""}`}
        body="The submitter gets your reason and can resubmit."
        confirmLabel="Return"
        reasonLabel="Reason for returning"
        onConfirm={() => {
          if (returning) act(returning, "Returned");
          setReturning(null);
        }}
      />
    </MemoSection>
  );
}
