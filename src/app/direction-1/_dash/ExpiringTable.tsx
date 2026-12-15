"use client";
import Link from "next/link";
import { companyName, daysUntil, students, ukDate } from "@/kit/data/sample";
import type { Contract, Tier } from "@/kit/data/types";
import { contractListHref, isLive, tierOf } from "../_d1/contractQuery";
import { recordHref } from "../_d1/href";
import { TIER_COLOUR } from "./colours";
import type { TierFilter, Window } from "./filters";

const th = "px-3 py-2 text-left text-meta font-medium text-muted";
const td = "px-3 py-2.5 text-copy";

/** Active or signed contracts ending in the window, soonest first. Renew for active ones, Open for the rest. */
export function ExpiringTable({ contracts, window: w, tier }: { contracts: Contract[]; window: Window; tier: TierFilter }) {
  const rows = contracts
    .filter((c) => isLive(c) && c.end >= w.from && c.end <= w.to && (tier === "all" || tierOf(c.companyId) === tier))
    .sort((a, b) => a.end.localeCompare(b.end));
  const listHref = contractListHref({ scope: "live", tier: tier === "all" ? undefined : tier, from: w.from, to: w.to });

  return (
    <section aria-labelledby="expiring-title" className="min-w-0">
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="expiring-title" className="text-h3 font-semibold text-heading">Contracts expiring soon</h2>
        <Link href={listHref} className="text-copy font-medium text-primary hover:underline">Open as a list</Link>
      </div>
      {rows.length === 0 ? (
        <p className="border-y border-line py-4 text-copy text-muted">No active or signed contracts end in {w.label}. Try a longer range.</p>
      ) : (
        <div role="region" aria-labelledby="expiring-title" tabIndex={0} className="relative max-w-full overflow-x-auto border-y border-line">
          <table className="w-full min-w-[640px]">
            <caption className="sr-only">Active or signed contracts ending in {w.label}, soonest first</caption>
            <thead className="border-b border-line">
              <tr><th scope="col" className={th}>Student</th><th scope="col" className={th}>Company</th><th scope="col" className={th}>Tier</th><th scope="col" className={th}>End date</th><th scope="col" className={`${th} text-right`}>Days left</th><th scope="col" className={th}><span className="sr-only">Action</span></th></tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((c) => <Row key={c.id} c={c} />)}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function Row({ c }: { c: Contract }) {
  const student = students.find((s) => s.id === c.studentId);
  const tier = tierOf(c.companyId) as Tier;
  const days = daysUntil(c.end);
  const renew = c.status === "Active";
  return (
    <tr className="hover:bg-surface-2">
      <td className={td}>{student ? <span className="text-heading">{student.name}</span> : <span className="text-muted">No student linked</span>}<span className="block text-meta text-muted">{c.ref}</span></td>
      <td className={`${td} text-body`}>{companyName(c.companyId)}</td>
      <td className={td}><span className="inline-flex items-center gap-1.5 text-body"><span aria-hidden className="size-2 rounded-full" style={{ background: TIER_COLOUR[tier] }} />{tier}</span></td>
      <td className={`${td} tabular-nums text-body`}>{ukDate(c.end)}</td>
      <td className={`${td} text-right tabular-nums ${days <= 30 ? "font-semibold text-heading" : "text-body"}`}>{days}</td>
      <td className={`${td} text-right`}>
        <Link href={recordHref("contracts", c.id)} className="inline-flex h-8 items-center rounded-ctl border border-line px-3 text-meta font-medium text-heading hover:bg-surface-2">
          {renew ? "Renew" : "Open"}<span className="sr-only"> {c.ref}</span>
        </Link>
      </td>
    </tr>
  );
}
