"use client";
import { useState } from "react";
import Link from "next/link";
import { ukDate } from "@/kit/data/sample";
import { A } from "../_components/nav";
import type { ExpiringContract } from "./data";
import { relDays } from "./dates";
import { TIER_COLOUR } from "./charts/colours";

const LIMIT = 6;

function TierLabel({ tier }: { tier: ExpiringContract["tier"] }) {
  return <span className="inline-flex items-center gap-1.5 whitespace-nowrap"><span className="w-2.5 h-2.5 rounded-[2px]" style={{ background: TIER_COLOUR[tier] }} aria-hidden />{tier}</span>;
}

/** Contracts in the current tier and date filter, soonest first. */
export function ExpiringTable({ rows, caption }: { rows: ExpiringContract[]; caption: string }) {
  const [all, setAll] = useState(false);
  const shown = all ? rows : rows.slice(0, LIMIT);
  if (rows.length === 0) {
    return <p className="py-6 text-[14px] text-muted border-t border-line">No contracts end in these dates for this tier. Try a wider date range or All tiers.</p>;
  }
  return (
    <div>
      <table className="w-full text-[14px] table-fixed">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="text-left text-[13px] text-muted">
            <th scope="col" className="py-2 pr-3 font-semibold">Contract</th>
            <th scope="col" className="py-2 pr-3 font-semibold w-[96px] max-sm:hidden">Tier</th>
            <th scope="col" className="py-2 pr-3 font-semibold w-[112px]">Ends</th>
            <th scope="col" className="py-2 pr-3 font-semibold w-[128px] max-md:hidden">Owner</th>
          </tr>
        </thead>
        <tbody>
          {shown.map((r) => (
            <tr key={r.id} className="border-t border-line align-top">
              <td className="py-2.5 pr-3 min-w-0">
                <Link href={`${A}/companies?id=${r.companyId}`} className="font-semibold text-heading hover:underline break-words">{r.company}</Link>
                <p className="text-[13px] text-muted break-words">{r.ref}, {r.type}<span className="sm:hidden">, {r.tier}</span></p>
              </td>
              <td className="py-2.5 pr-3 max-sm:hidden"><TierLabel tier={r.tier} /></td>
              <td className="py-2.5 pr-3 tabular-nums">{ukDate(r.end)}<p className={`text-[13px] ${r.daysLeft <= 7 ? "text-danger font-semibold" : "text-muted"}`}>{relDays(r.daysLeft)}</p></td>
              <td className="py-2.5 pr-3 max-md:hidden">{r.owner}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length > LIMIT && (
        <button type="button" onClick={() => setAll((v) => !v)} aria-expanded={all} className="mt-2 h-8 px-2 -ml-2 rounded-ctl text-[13px] font-semibold text-primary hover:bg-tint">
          {all ? "Show fewer" : `Show all ${rows.length} contracts`}
        </button>
      )}
    </div>
  );
}
