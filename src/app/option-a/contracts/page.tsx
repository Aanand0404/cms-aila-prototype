"use client";
import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ExternalLink, Download, Search } from "lucide-react";
import { useStore } from "@/kit/data/store";
import { companyName, studentName, ukDate } from "@/kit/data/sample";
import { contractStatusLabel, signingFor } from "@/kit/data/cms";
import type { Contract } from "@/kit/data/types";
import { ButtonLink } from "@/kit/ui/Button";
import { StatusPill } from "@/kit/ui/Pill";
import { useToast } from "@/kit/ui/Toast";
import { PageHeader } from "../_components/PageHeader";
import { Card, Pager, SampleTag, Tabs, useTab } from "../_components/ui";
import { A } from "../_components/nav";
import { ContractDetail } from "./ContractDetail";

const TABS = [
  { key: "frameworks", label: "UCL ↔ Company Frameworks", type: "Framework Agreement" },
  { key: "projects", label: "Project Descriptions", type: "Project Description" },
  { key: "students", label: "UCL ↔ Student Agreements", type: "Student Agreement" },
  { key: "variations", label: "Variation Agreements", type: "Variation Agreement" },
] as const;

type Col = [string, (c: Contract) => React.ReactNode];
const open = (c: Contract) => <Link href={`${A}/contracts?id=${c.id}`} className="font-semibold text-heading hover:underline">{c.title}</Link>;
const ref = (c: Contract) => (c.status === "Draft" ? <span className="text-muted">Draft, not yet issued</span> : c.ref);
const COLS: Record<string, Col[]> = {
  frameworks: [["Organisation", (c) => <Link href={`${A}/contracts?id=${c.id}`} className="font-semibold text-heading hover:underline">{companyName(c.companyId)}</Link>], ["Reference", (c) => c.ref], ["Date", (c) => ukDate(c.start)], ["Status", (c) => <StatusPill status={contractStatusLabel(c.status)} />],
    ["Signing", (c) => { const s = signingFor(c); return s ? <span className="text-[12px]">University {s.university ? "signed" : "pending"} | Organisation {s.organisation ? "signed" : "pending"}</span> : <span className="text-muted">Not sent</span>; }]],
  projects: [["Title", open], ["Reference", ref], ["Organisation", (c) => companyName(c.companyId)], ["Student", (c) => (c.studentId ? studentName(c.studentId) : "TBC")], ["Status", (c) => <StatusPill status={contractStatusLabel(c.status)} />]],
  students: [["Student", (c) => <Link href={`${A}/contracts?id=${c.id}`} className="font-semibold text-heading hover:underline">{studentName(c.studentId)}</Link>], ["Project", (c) => c.title.replace("Student agreement: ", "Placement: ")], ["Organisation", (c) => companyName(c.companyId)], ["Type", () => "IXN"], ["Status", (c) => <StatusPill status={contractStatusLabel(c.status)} />], ["Reference", ref]],
  variations: [["Title", open], ["Reference", (c) => `${c.ref} · dated ${ukDate(c.start)}`], ["Framework", (c) => companyName(c.companyId)], ["Status", (c) => <StatusPill status={contractStatusLabel(c.status)} />]],
};

export default function Contracts() {
  const id = useSearchParams().get("id");
  const all = useStore((s) => s.contracts);
  const tab = useTab(TABS.map((t) => t.key));
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const toast = useToast();
  if (id) return <ContractDetail contract={all.find((c) => c.id === id)} />;
  const t = TABS.find((x) => x.key === tab)!;
  const ofType = all.filter((c) => c.type === t.type);
  const rows = ofType.filter((c) => (!status || c.status === status) && `${c.title} ${c.ref} ${companyName(c.companyId)}`.toLowerCase().includes(q.toLowerCase()));
  const cols = COLS[tab];
  return (
    <>
      <PageHeader title="Contracts" badge={<SampleTag />} subtitle="Framework agreements, project descriptions, student agreements and variation agreements."
        primary={<ButtonLink href={`${A}/contracts/new`}>New Contract</ButtonLink>} />
      <Tabs base={`${A}/contracts`} active={tab} tabs={TABS.map((x) => ({ key: x.key, label: x.label, count: all.filter((c) => c.type === x.type).length }))} />
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="relative w-full max-w-[340px]"><label htmlFor="c-q" className="sr-only">Search</label><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
          <input id="c-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search titles, references, organisations" className="w-full h-10 rounded-[6px] border border-line bg-surface pl-9 pr-3 text-[14px]" /></div>
        <label htmlFor="c-status" className="sr-only">Status</label>
        <select id="c-status" value={status} onChange={(e) => setStatus(e.target.value)} className="h-10 rounded-[6px] border border-line bg-surface px-3 text-[14px]"><option value="">All statuses</option>{[...new Set(ofType.map((c) => c.status))].map((s) => <option key={s} value={s}>{contractStatusLabel(s)}</option>)}</select>
      </div>
      <Card>
        <div className="overflow-x-auto -mx-5"><table className="w-full text-[13px] min-w-[860px]">
          <thead><tr className="text-left text-muted bg-surface-2">{[...cols.map(([h]) => h), "Action"].map((h) => <th key={h} className="px-5 py-2.5 font-semibold">{h}</th>)}</tr></thead>
          <tbody>{rows.map((c) => (
            <tr key={c.id} className="border-t border-line hover:bg-surface-2">
              {cols.map(([h, r]) => <td key={h} className="px-5 py-3">{r(c)}</td>)}
              <td className="px-5"><div className="flex gap-1.5">
                <Link href={`${A}/contracts?id=${c.id}`} title="Open" aria-label={`Open ${c.ref}`} className="inline-flex w-8 h-8 items-center justify-center rounded-[6px] border border-line hover:bg-surface"><ExternalLink size={15} aria-hidden /></Link>
                <button type="button" onClick={() => toast.success(`${c.ref}.pdf downloaded (sample).`)} title="Download" aria-label={`Download ${c.ref}`} className="inline-flex w-8 h-8 items-center justify-center rounded-[6px] border border-line hover:bg-surface"><Download size={15} aria-hidden /></button>
              </div></td>
            </tr>
          ))}</tbody>
        </table></div>
        {rows.length === 0 && <p className="py-6 text-center text-muted text-[14px]">No {t.label.toLowerCase()} match.</p>}
        <Pager shown={rows.length} total={rows.length} />
      </Card>
    </>
  );
}
