"use client";
import Link from "next/link";
import { useMemo } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import { useRole } from "@/kit/role/RoleContext";
import { useStore } from "@/kit/data/store";
import { dueLabel, tasksFor, type Task } from "@/kit/data/tasks";
import { complianceDocs, isExpiring, TODAY } from "@/kit/data/sample";
import { ButtonLink } from "@/kit/ui/Button";
import { ListRow, RowList } from "@/kit/ui/ListRow";
import { Loadable } from "./_d1/Loadable";
import { to } from "./_d1/href";

const LONG_DATE = new Date(`${TODAY}T09:00:00Z`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function UpNext({ task }: { task: Task }) {
  return (
    <section aria-labelledby="up-next" className="card p-6 sm:p-7">
      <p id="up-next" className="text-meta uppercase tracking-[0.08em] text-muted">Most urgent</p>
      <h2 className="mt-2 font-display text-h2 text-heading">{task.title}</h2>
      <p className="mt-1.5 text-copy text-body">{task.reason}</p>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <ButtonLink href={to(task.href)} icon={ArrowRight}>{task.action}</ButtonLink>
        <span className={`text-copy ${task.daysLeft < 0 ? "text-danger" : "text-muted"}`}>{dueLabel(task.daysLeft)}</span>
      </div>
    </section>
  );
}

function Glance() {
  const contracts = useStore((s) => s.contracts);
  const expiring = contracts.filter((c) => isExpiring(c)).length;
  const gaps = complianceDocs.filter((d) => d.status !== "Valid").length;
  const links = [
    { label: "Contracts ending within 60 days", n: expiring, href: to("contracts?filter=expiring") },
    { label: "Compliance gaps", n: gaps, href: to("compliance") },
  ];
  return (
    <aside aria-labelledby="glance" className="lg:pt-1">
      <h2 id="glance" className="text-meta uppercase tracking-[0.08em] text-muted">Also worth knowing</h2>
      <ul className="mt-3 space-y-1">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="group flex items-baseline justify-between gap-4 rounded-ctl px-3 py-2.5 -mx-3 hover:bg-surface-2">
              <span className="text-copy text-body group-hover:text-heading">{l.label}</span>
              <span className="text-copy font-semibold text-heading">{l.n}</span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}

/** Home: "Needs you today". One inbox sorted by urgency; the top item carries the only primary action. */
export default function NeedsYouToday() {
  const { userName } = useRole();
  const approvals = useStore((s) => s.approvals);
  const contracts = useStore((s) => s.contracts);
  const tasks = useMemo(() => tasksFor(approvals, contracts), [approvals, contracts]);
  const [top, ...rest] = tasks;

  return (
    <div className="mx-auto max-w-[1080px]">
      <div className="mb-8">
        <p className="text-copy text-muted">{LONG_DATE}</p>
        <h1 className="mt-1 font-display text-h1 text-heading">Good morning, {userName.split(" ")[0]}</h1>
        <p className="mt-1.5 text-copy text-muted">
          {tasks.length ? `${tasks.length} things need you today, most urgent first.` : "Nothing needs you today."}
        </p>
      </div>
      <div className="grid gap-10 lg:grid-cols-[1fr_260px]">
        <div className="min-w-0 space-y-8">
          <Loadable empty="You are all caught up. New work will appear here." emptyIcon={CircleCheck} isEmpty={!top}>
            {top && <UpNext task={top} />}
            {rest.length > 0 && (
              <section aria-labelledby="then" className="mt-8">
                <h2 id="then" className="mb-3 text-h3 font-semibold text-heading">Then</h2>
                <RowList label="Other tasks, most urgent first">
                  {rest.map((t) => (
                    <ListRow key={t.id} title={t.title} meta={t.reason} aside={dueLabel(t.daysLeft)} href={to(t.href)} />
                  ))}
                </RowList>
              </section>
            )}
          </Loadable>
        </div>
        <Glance />
      </div>
    </div>
  );
}
