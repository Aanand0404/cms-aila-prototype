"use client";
import { ArrowRight } from "lucide-react";
import { approvalDetail } from "@/kit/data/cms";
import { assessments } from "@/kit/data/assessments";
import { companyName } from "@/kit/data/sample";
import { ButtonLink } from "@/kit/ui/Button";
import { ListRow, RowList } from "@/kit/ui/ListRow";
import { EmptyState, ErrorState, SkeletonTable } from "@/kit/ui/States";
import { useMockLoad } from "@/kit/useMockLoad";
import type { Approval } from "@/kit/data/types";
import { dueText, useApprovalQueue } from "../data/approvals";
import { d3Href } from "../links";
import { PageHead } from "../shell/PageHead";

function Rows({ label, items, aside }: { label: string; items: Approval[]; aside: (a: Approval) => string }) {
  return (
    <RowList label={label}>
      {items.map((a) => {
        const d = approvalDetail[a.id];
        return (
          <ListRow key={a.id} href={d3Href("approvals", a.id)} title={a.title} meta={d ? `${companyName(d.companyId)}: ${d.proposed}` : a.submittedBy} status={a.status} aside={aside(a)} />
        );
      })}
    </RowList>
  );
}

/** Approvals as three short lists: mine, with a higher tier, decided. One primary action: start the most urgent. */
export function ApprovalList() {
  const { waiting, higher, decided } = useApprovalQueue();
  const { state, retry } = useMockLoad(500);

  return (
    <div className="mx-auto max-w-[880px]">
      <PageHead
        title="Approvals"
        sub={`${waiting.length} waiting on you, ${higher.length} with a higher tier`}
        action={waiting.length > 0 && <ButtonLink href={d3Href("approvals", waiting[0].id)} icon={ArrowRight}>Start with the most urgent</ButtonLink>}
      />
      {state === "loading" && <SkeletonTable rows={4} cols={3} />}
      {state === "error" && <ErrorState message="We could not load your approvals." onRetry={retry} />}
      {state === "empty" && <EmptyState message="Nothing is waiting for your decision." actionLabel="Back to the briefing" href={d3Href()} />}
      {state === "ready" && (
        <div className="space-y-10">
          <section aria-labelledby="d3-apr-mine">
            <h2 id="d3-apr-mine" className="mb-3 text-h3 text-heading">Waiting on you</h2>
            {waiting.length ? (
              <Rows label="Waiting on you" items={waiting} aside={(a) => `AILA: ${assessments[a.id]?.recommendation ?? "No view"}, ${dueText(a.due)}`} />
            ) : (
              <EmptyState message="You have cleared everything. Nice work." actionLabel="Back to the briefing" href={d3Href()} />
            )}
          </section>
          {higher.length > 0 && (
            <section aria-labelledby="d3-apr-higher">
              <h2 id="d3-apr-higher" className="mb-3 text-h3 text-heading">With a higher tier</h2>
              <Rows label="With a higher tier" items={higher} aside={() => "Nothing for you to do"} />
            </section>
          )}
          {decided.length > 0 && (
            <section aria-labelledby="d3-apr-done">
              <h2 id="d3-apr-done" className="mb-3 text-h3 text-heading">Decided</h2>
              <Rows label="Decided" items={decided} aside={(a) => a.submittedBy} />
            </section>
          )}
        </div>
      )}
    </div>
  );
}
