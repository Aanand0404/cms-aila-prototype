"use client";
import { ArrowRight, Sparkles } from "lucide-react";
import { useRole } from "@/kit/role/RoleContext";
import { useStore } from "@/kit/data/store";
import { useAssistant } from "@/kit/assistant/AssistantProvider";
import { isExpiring, TODAY } from "@/kit/data/sample";
import { ButtonLink } from "@/kit/ui/Button";
import { ErrorState, Skeleton } from "@/kit/ui/States";
import { useMockLoad } from "@/kit/useMockLoad";
import { useApprovalQueue } from "../data/approvals";
import { d3Href } from "../links";
import { InlineAction } from "../ui/InlineAction";
import { Decisions, say } from "./Decisions";
import { Ending } from "./Ending";
import { Gaps, gapDocs } from "./Gaps";
import { Since } from "./Since";

const longDate = new Date(`${TODAY}T07:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function MemoSkeleton() {
  return (
    <div role="status" aria-label="AILA is writing your briefing" className="space-y-4">
      <Skeleton className="h-10 w-2/3" />
      <Skeleton className="h-5 w-full" />
      <Skeleton className="h-5 w-5/6" />
      <Skeleton className="mt-10 h-24 w-full" />
      <Skeleton className="h-24 w-full" />
    </div>
  );
}

/**
 * Home: a short memo written by AILA. One primary action (start with the most urgent decision);
 * every other action is an inline link inside the sentence it belongs to.
 */
export function Briefing() {
  const { userName } = useRole();
  const { openPanel } = useAssistant();
  const { waiting } = useApprovalQueue();
  const ending = useStore((s) => s.contracts.filter(isExpiring).length);
  const { state, retry } = useMockLoad(500);
  const gaps = gapDocs().length;

  if (state === "loading") return <div className="mx-auto max-w-read"><MemoSkeleton /></div>;
  if (state === "error") return <div className="mx-auto max-w-read"><ErrorState message="AILA could not write your briefing." onRetry={retry} /></div>;

  return (
    <article className="mx-auto max-w-read">
      <p className="flex items-center gap-2 text-meta font-semibold uppercase tracking-wide text-primary">
        <Sparkles size={14} aria-hidden /> Morning briefing, {longDate}
      </p>
      <h1 className="mt-3 font-display text-display leading-tight text-heading">Good morning, {userName.split(" ")[0]}.</h1>
      <p className="mt-4 text-lead leading-relaxed text-body">
        {waiting.length ? `${say(waiting.length)} decision${waiting.length === 1 ? "" : "s"} need you today.` : "No decisions need you today."}{" "}
        {say(ending)} contract{ending === 1 ? "" : "s"} end within 60 days and {say(gaps).toLowerCase()} compliance documents need attention. Everything else is on track.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
        {waiting.length > 0 && (
          <ButtonLink href={d3Href("approvals", waiting[0].id)} icon={ArrowRight}>Start with the most urgent</ButtonLink>
        )}
        <p className="text-meta text-muted">Written by AILA at 07:00 UTC. Press Ctrl K to jump anywhere.</p>
      </div>

      <div className="mt-12 space-y-10">
        <Decisions />
        <Ending />
        <Gaps />
        <Since />
      </div>

      <p className="mt-12 border-t border-line pt-6 text-copy text-muted">
        That is everything for today. <InlineAction onClick={openPanel}>Ask AILA a follow-up</InlineAction>
      </p>
    </article>
  );
}
