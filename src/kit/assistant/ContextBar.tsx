"use client";

import { Building2, ChevronDown, FileText, FolderOpen, GraduationCap, ShieldCheck, UserRound } from "lucide-react";
import type { AssistantContext, RecordType } from "./context";
import type { Scope } from "./answers";

const RECORD_ICON: Record<RecordType, typeof FileText> = {
  Student: GraduationCap,
  Company: Building2,
  Contract: FileText,
  Variation: FileText,
  Approval: FileText,
  "Compliance document": ShieldCheck,
  User: UserRound,
};

type Props = {
  ctx: AssistantContext;
  scope: Scope;
  onScope: (s: Scope) => void;
  counts: { students: number; contracts: number };
};

export const SCOPE_LABEL: Record<Exclude<Scope, "record">, string> = {
  all: "All students and contracts",
  students: "All students",
  contracts: "All contracts",
};

/** Shows what Ask AILA is looking at, with a selector to widen or narrow it. */
export function ContextBar({ ctx, scope, onScope, counts }: Props) {
  const onRecord = ctx.kind === "record" && scope === "record";
  const Icon = onRecord ? RECORD_ICON[ctx.type] : FolderOpen;
  const label = onRecord ? `${ctx.type} context` : "Portfolio context";
  const value = onRecord ? ctx.name : SCOPE_LABEL[scope === "record" ? "all" : scope];
  const total = counts.students + counts.contracts;

  return (
    <div className="flex items-center gap-3 border-b border-line bg-surface-2 px-6 py-3">
      <Icon size={17} className="shrink-0 text-muted" aria-hidden />
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted">{label}</p>
        <p className="truncate text-[13px] text-heading" title={value}>{value}</p>
        {onRecord && ctx.ref && <p className="truncate text-[11px] text-muted">{ctx.ref}</p>}
      </div>
      <label className="relative shrink-0">
        <span className="sr-only">What Ask AILA should look at</span>
        <select value={scope} onChange={(e) => onScope(e.target.value as Scope)}
          className="h-8 cursor-pointer appearance-none rounded-md border border-line bg-surface pl-2.5 pr-8 text-[12px] text-heading hover:border-primary">
          {ctx.kind === "record" && <option value="record">This {ctx.type.toLowerCase()}</option>}
          <option value="all">{total} Records</option>
          <option value="students">{counts.students} Students</option>
          <option value="contracts">{counts.contracts} Contracts</option>
        </select>
        <ChevronDown size={14} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
      </label>
    </div>
  );
}
