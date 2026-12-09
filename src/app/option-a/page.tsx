"use client";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useStore } from "@/kit/data/store";
import { companies, companyName, ukDate, TODAY } from "@/kit/data/sample";
import { contractStatusLabel, MEMBERSHIPS, signingFor } from "@/kit/data/cms";
import { PageHeader } from "./_components/PageHeader";
import { Card, SampleTag } from "./_components/ui";
import { A } from "./_components/nav";

const COLOURS = ["#dcb06a", "#b9a6cf", "#8aafc0", "#2d5a47", "#9cc79a", "#6b7a72", "#c9d3cc"];

function Donut({ title, data }: { title: string; data: [string, number][] }) {
  const total = data.reduce((n, [, v]) => n + v, 0);
  let acc = 0;
  const stops = data.map(([, v], i) => { const s = (acc / total) * 360; acc += v; return `${COLOURS[i % 7]} ${s}deg ${(acc / total) * 360}deg`; }).join(",");
  return (
    <Card title={title}>
      <div className="flex items-center gap-6">
        <div className="relative w-32 h-32 shrink-0 rounded-full" style={{ background: `conic-gradient(${stops})` }} role="img" aria-label={`${title}: ${data.map(([k, v]) => `${k} ${v}`).join(", ")}`}>
          <div className="absolute inset-5 rounded-full bg-surface flex flex-col items-center justify-center"><span className="text-[22px] font-bold">{total}</span><span className="text-[11px] text-muted">total</span></div>
        </div>
        <ul className="space-y-1.5 text-[13px] flex-1">{data.map(([k, v], i) => <li key={k} className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full" style={{ background: COLOURS[i % 7] }} aria-hidden /><span className="flex-1">{k}</span><b>{v}</b></li>)}</ul>
      </div>
    </Card>
  );
}

export default function Dashboard() {
  const contracts = useStore((s) => s.contracts);
  const approvals = useStore((s) => s.approvals);
  const variations = useStore((s) => s.variations);
  const pendingSig = contracts.filter((c) => c.status === "Pending signatures");
  const tiles: [string, number, string, string][] = [
    ["Pending signatures", pendingSig.length, "bg-warning-tint text-warning", `${A}/contracts`],
    ["Pending approvals", approvals.filter((a) => a.status === "Awaiting review").length, "bg-warning-tint text-warning", `${A}/approvals`],
    ["Active contracts", contracts.filter((c) => c.status === "Active").length, "bg-tint text-primary", `${A}/contracts`],
    ["Open variations", variations.filter((v) => v.status === "Requested").length, "bg-info-tint text-info", `${A}/variations`],
  ];
  const statuses = ["Pending signatures", "Draft", "Issued", "Active", "Signed", "Completed", "Withdrawn"] as const;
  const ending = contracts.filter((c) => c.type === "Project Description" && ["Active", "Signed"].includes(c.status) && c.end >= TODAY).sort((a, b) => a.end.localeCompare(b.end)).slice(0, 4);
  const recent = [...contracts].sort((a, b) => b.start.localeCompare(a.start)).slice(0, 4);
  const row = "flex items-center gap-3 py-2.5 border-t border-line first:border-0 hover:bg-surface-2 -mx-2 px-2 rounded";
  return (
    <>
      <PageHeader title="Dashboard" badge={<SampleTag />} subtitle="Contracts, approvals and placements across all companies." />
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {tiles.map(([label, n, tone, href]) => (
          <Link key={label} href={href} className={`rounded-[12px] p-4 border border-line ${tone} hover:shadow`}><p className="text-[13px] font-semibold">{label}</p><p className="text-[30px] font-bold mt-1">{n}</p></Link>
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <Donut title="Status across all contracts" data={statuses.map((s) => [contractStatusLabel(s), contracts.filter((c) => c.status === s).length] as [string, number]).filter(([, v]) => v > 0)} />
        <Donut title="Membership by tier" data={MEMBERSHIPS.map((m) => [m, companies.filter((c) => c.tier === m).length] as [string, number]).filter(([, v]) => v > 0)} />
      </div>
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <Card title="Placements ending soon">
          {ending.map((c) => <Link key={c.id} href={`${A}/contracts?id=${c.id}`} className={row}><div className="flex-1 min-w-0"><p className="font-semibold text-[14px] truncate">{c.title}</p><p className="text-[12px] text-muted">{companyName(c.companyId)} · ends {ukDate(c.end)}</p></div><ChevronRight size={16} aria-hidden /></Link>)}
        </Card>
        <Card title="Recent activity">
          {recent.map((c) => <Link key={c.id} href={`${A}/contracts?id=${c.id}`} className={row}><div className="flex-1 min-w-0"><p className="font-semibold text-[14px] truncate">{c.type}, {companyName(c.companyId)}</p><p className="text-[12px] text-muted">{c.title} · {ukDate(c.start)}</p></div><ChevronRight size={16} aria-hidden /></Link>)}
        </Card>
      </div>
      <Card title="Awaiting signature" action={<Link href={`${A}/contracts`} className="text-[13px] font-semibold text-primary hover:underline">View all</Link>}>
        <div className="overflow-x-auto"><table className="w-full text-[13px]">
          <thead><tr className="text-left text-muted bg-surface-2">{["Document", "Type", "Parties", "Date", "Awaiting"].map((h) => <th key={h} className="px-3 py-2 font-semibold">{h}</th>)}</tr></thead>
          <tbody>{pendingSig.map((c) => { const s = signingFor(c); return (
            <tr key={c.id} className="border-t border-line"><td className="px-3 py-2.5"><Link href={`${A}/contracts?id=${c.id}`} className="font-semibold hover:underline">{c.title}</Link></td><td className="px-3">{c.type}</td><td className="px-3">UCL, {companyName(c.companyId)}</td><td className="px-3">{ukDate(c.start)}</td><td className="px-3">{[!s?.university && "University", !s?.organisation && "Organisation"].filter(Boolean).join(", ")}</td></tr>
          ); })}</tbody>
        </table></div>
      </Card>
    </>
  );
}
