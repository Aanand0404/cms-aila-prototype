"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckSquare } from "lucide-react";
import { useStore } from "@/kit/data/store";
import { approvalTasks, dueLabel } from "@/kit/data/tasks";
import { approvalDetail } from "@/kit/data/cms";
import { ukDate } from "@/kit/data/sample";
import { ButtonLink } from "@/kit/ui/Button";
import { ListRow, RowList } from "@/kit/ui/ListRow";
import { PageHeader } from "../_d1/PageHeader";
import { Segmented } from "../_d1/Segmented";
import { RangeList, readRange } from "./RangeList";
import { Loadable } from "../_d1/Loadable";
import { recordHref, to } from "../_d1/href";
import { Review } from "./Review";

type Tab = "you" | "higher" | "done";

/** Approvals queue. Primary action: review the most urgent item. ?id= opens the split review. */
export default function ApprovalsPage() {
  const params = useSearchParams();
  const approvals = useStore((s) => s.approvals);
  const [tab, setTab] = useState<Tab>("you");
  const id = params.get("id");
  const current = id ? approvals.find((a) => a.id === id) : undefined;
  if (current) return <Review key={current.id} a={current} />;

  const queue = approvalTasks(approvals);
  const higher = approvals.filter((a) => a.status === "Awaiting review" && approvalDetail[a.id]?.higher);
  const done = approvals.filter((a) => a.status !== "Awaiting review");
  const range = readRange(params);
  const byId = new Map(approvals.map((a) => [a.id, a]));

  return (
    <div className="mx-auto max-w-[920px]">
      <PageHeader title="Approvals" description={queue.length ? `${queue.length} waiting on you, most urgent first` : "Nothing is waiting on you"}
        action={queue[0] && <ButtonLink href={to(queue[0].href)} icon={ArrowRight}>Review next</ButtonLink>} />
      {range ? <RangeList approvals={approvals} range={range} /> : <>
      <div className="mb-4">
        <Segmented label="Approval queue" value={tab} onChange={setTab} options={[
          { value: "you", label: "Waiting on you", count: queue.length },
          { value: "higher", label: "Higher tier", count: higher.length },
          { value: "done", label: "Decided", count: done.length },
        ]} />
      </div>
      <Loadable empty="You are all caught up. New approvals will appear here." emptyIcon={CheckSquare} isEmpty={tab === "you" ? !queue.length : tab === "higher" ? !higher.length : !done.length}>
        <RowList label="Approvals">
          {tab === "you" && queue.map((t) => {
            const a = byId.get(t.id.replace(/^t-/, ""));
            return <ListRow key={t.id} title={t.title} meta={`${t.reason} · from ${a?.submittedBy ?? "a colleague"}`} aside={dueLabel(t.daysLeft)} href={to(t.href)} />;
          })}
          {tab === "higher" && higher.map((a) => <ListRow key={a.id} title={a.title} meta={`Submitted ${ukDate(a.submitted)} by ${a.submittedBy}`} aside="With the higher tier" href={recordHref("approvals", a.id)} />)}
          {tab === "done" && done.map((a) => <ListRow key={a.id} title={a.title} meta={`Submitted ${ukDate(a.submitted)} by ${a.submittedBy}`} status={a.status} href={recordHref("approvals", a.id)} />)}
        </RowList>
      </Loadable>
      </>}
    </div>
  );
}
