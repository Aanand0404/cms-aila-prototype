"use client";
import { ArrowRight } from "lucide-react";
import { useStore } from "@/kit/data/store";
import { useRole } from "@/kit/role/RoleContext";
import { assessments } from "@/kit/data/assessments";
import { tasksFor, dueLabel } from "@/kit/data/tasks";
import { ButtonLink } from "@/kit/ui/Button";
import Link from "next/link";
import { BASE, queueOf } from "../../_lib/queue";
import { ChangeFeed } from "./ChangeFeed";
import { useMockLoad } from "@/kit/useMockLoad";
import { SkeletonCards, ErrorState } from "@/kit/ui/States";

/** Home: what needs a decision, what changed since the last visit, and what is coming up. */
export function Home() {
  const { userName } = useRole();
  const all = useStore((s) => s.approvals);
  const contracts = useStore((s) => s.contracts);
  const { state, retry } = useMockLoad();
  const empty = state === "empty";
  const queue = empty ? [] : queueOf(all);
  const approve = queue.filter((a) => assessments[a.id]?.recommendation === "Approve").length;
  const ret = queue.filter((a) => assessments[a.id]?.recommendation === "Return").length;
  const upcoming = empty ? [] : tasksFor(all, contracts).filter((t) => t.kind !== "approval").sort((a, b) => a.daysLeft - b.daysLeft).slice(0, 4);

  return (
    <main id="main" className="mx-auto max-w-page px-6 py-10">
      <h1 className="font-display text-h1 text-heading">Good morning, {userName.split(" ")[0]}</h1>
      <p className="mt-1 text-copy text-muted">Since your last visit on 30 November 2026 at 17:00 UTC</p>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-10">
          <section aria-labelledby="decide" className="rounded-panel border border-line bg-surface p-6 shadow-card sm:p-8">
            <h2 id="decide" className="font-display text-h2 text-heading">
              {queue.length ? `${queue.length} ${queue.length === 1 ? "decision waits" : "decisions wait"} on you` : "No decisions wait on you"}
            </h2>
            <p className="mt-2 text-copy text-body">
              {queue.length ? `AILA has checked each one: it suggests approving ${approve} and returning ${ret}. You confirm or override.` : "New approvals appear here as they are submitted."}
            </p>
            {queue.length > 0 && <div className="mt-6"><ButtonLink href={`${BASE}/approvals/`} icon={ArrowRight}>Start reviewing</ButtonLink></div>}
          </section>

          <section aria-labelledby="changed">
            <h2 id="changed" className="mb-3 text-h3 font-semibold text-heading">Changed since your last visit</h2>
            {state === "loading" && <div aria-busy="true" aria-label="Loading changes"><SkeletonCards count={3} /></div>}
            {state === "error" && <ErrorState message="We couldn't load recent changes." onRetry={retry} />}
            {(state === "ready" || empty) && <ChangeFeed forceEmpty={empty} />}
          </section>
        </div>

        <section aria-labelledby="coming" className="min-w-0">
          <h2 id="coming" className="mb-3 text-h3 font-semibold text-heading">Coming up</h2>
          {state === "loading" && <div aria-busy="true" aria-label="Loading what is coming up"><SkeletonCards count={3} /></div>}
          {state === "error" && <ErrorState message="We couldn't load what is coming up." onRetry={retry} />}
          {(state === "ready" || empty) && upcoming.length === 0 && (
            <p className="rounded-card border border-line bg-surface px-5 py-6 text-copy text-muted">Nothing is expiring or missing. Deadlines appear here.</p>
          )}
          {state === "ready" && upcoming.length > 0 && (
          <ul aria-label="Expiring contracts and compliance gaps" className="divide-y divide-line rounded-card border border-line bg-surface">
            {upcoming.map((t) => (
              <li key={t.id}>
                <Link href={`${BASE}/${t.href.replace("?", "/?")}`} className="block px-5 py-4 hover:bg-surface-2">
                  <span className="block text-copy font-semibold text-heading">{t.title}</span>
                  <span className="mt-0.5 block text-copy text-body">{t.reason}</span>
                  <span className={`mt-1 block text-meta ${t.daysLeft < 0 ? "font-semibold text-danger" : "text-muted"}`}>{dueLabel(t.daysLeft)}</span>
                </Link>
              </li>
            ))}
          </ul>
          )}
        </section>
      </div>
    </main>
  );
}
