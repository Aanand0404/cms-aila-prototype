"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { CircleCheck } from "lucide-react";
import { useRole } from "@/kit/role/RoleContext";
import { useStore } from "@/kit/data/store";
import { attentionHref, buildAttention, typesFor, type AttentionType } from "../_dash/attention";
import { DEFAULT_FILTERS, forwardWindow, parseFilters } from "../_dash/filters";
import { tierMatches } from "../_dash/metrics";
import { AttentionRow } from "../_dash/NeedsAttention";
import { PageHeader } from "../_d1/PageHeader";
import { to } from "../_d1/href";

/** Every Needs attention item for this role, most urgent first, filterable by type. */
export default function AttentionPage() {
  const params = useSearchParams();
  const { role, userName } = useRole();
  const approvals = useStore((s) => s.approvals);
  const contracts = useStore((s) => s.contracts);
  const variations = useStore((s) => s.variations);
  const filters = useMemo(() => parseFilters(params) ?? DEFAULT_FILTERS, [params]);
  const w = useMemo(() => forwardWindow(filters), [filters]);
  const types = typesFor(role);
  const type = types.find((t) => t.type === params.get("type"))?.type as AttentionType | undefined;

  const all = useMemo(() => buildAttention({ approvals, contracts, variations, role, userName, window: w }).filter((i) => tierMatches(i.companyId, filters.tier)),
    [approvals, contracts, variations, role, userName, w, filters.tier]);
  const shown = type ? all.filter((i) => i.type === type) : all;
  const chip = (on: boolean) => `inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-meta ${on ? "border-primary bg-tint font-semibold text-heading" : "border-line text-body hover:bg-surface-2"}`;

  return (
    <div className="mx-auto max-w-[920px]">
      <PageHeader title="Needs attention" back={{ href: to(""), label: "Dashboard" }}
        description={`${all.length} open items, most urgent first. Expiring contracts end in ${w.label}${filters.tier === "all" ? "" : `; ${filters.tier} only`}.`} />
      <nav aria-label="Filter by type" className="mb-4">
        <ul className="flex flex-wrap gap-2">
          <li><Link href={attentionHref(undefined, filters)} aria-current={!type ? "page" : undefined} className={chip(!type)}>All types <span className="tabular-nums">{all.length}</span></Link></li>
          {types.map((t) => {
            const n = all.filter((i) => i.type === t.type).length;
            return <li key={t.type}><Link href={attentionHref(t.type, filters)} aria-current={type === t.type ? "page" : undefined} className={chip(type === t.type)}>{t.label} <span className="tabular-nums">{n}</span></Link></li>;
          })}
        </ul>
      </nav>
      {shown.length === 0 ? (
        <p className="flex items-center gap-2 border-y border-line py-4 text-copy text-muted"><CircleCheck size={18} aria-hidden className="text-success" /> Nothing of this type needs your attention.</p>
      ) : (
        <ol aria-label="Items, most urgent first" className="divide-y divide-line border-y border-line">
          {shown.map((i) => <AttentionRow key={i.id} item={i} />)}
        </ol>
      )}
    </div>
  );
}
