"use client";
import Link from "next/link";
import { useStore } from "@/kit/data/store";
import { companyName, daysUntil, isExpiring, ukDate } from "@/kit/data/sample";
import { useToast } from "@/kit/ui/Toast";
import { d3Href } from "../links";
import { InlineAction } from "../ui/InlineAction";
import { MemoItem, MemoSection } from "./MemoSection";
import { say } from "./Decisions";

/** Contracts in their last 60 days, soonest first, with any open variation that would change them. */
export function Ending() {
  const contracts = useStore((s) => s.contracts);
  const variations = useStore((s) => s.variations);
  const toast = useToast();
  const ending = contracts.filter(isExpiring).sort((a, b) => a.end.localeCompare(b.end));

  const intro = ending.length
    ? `${say(ending.length)} contract${ending.length === 1 ? " ends" : "s end"} in the next 60 days. Open one to extend it, or remind its owner.`
    : "No contracts end in the next 60 days.";

  return (
    <MemoSection id="d3-ending" title="Contracts ending soon" intro={intro}>
      {ending.map((k) => {
        const v = variations.find((x) => x.contractId === k.id && x.status === "Requested");
        return (
          <MemoItem key={k.id} actions={<InlineAction label={`Remind owner ${k.owner} about ${k.ref}`} onClick={() => toast.success(`Reminder sent to ${k.owner}`)}>Remind owner</InlineAction>}>
            <Link href={d3Href("contracts", k.id)} className="font-semibold text-heading underline-offset-4 hover:underline">{k.title}</Link> with {companyName(k.companyId)} ends on {ukDate(k.end)}, in {daysUntil(k.end)} days.
            {v && <span className="text-muted"> {v.ref} would extend it; it is in your decisions above.</span>}
          </MemoItem>
        );
      })}
    </MemoSection>
  );
}
