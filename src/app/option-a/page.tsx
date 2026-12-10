"use client";
import Link from "next/link";
import { Plus } from "lucide-react";
import { ButtonLink } from "@/kit/ui/Button";
import { useStore } from "@/kit/data/store";
import { companies, companyName, ukDate, TODAY } from "@/kit/data/sample";
import { contractStatusLabel, MEMBERSHIPS, signingFor } from "@/kit/data/cms";
import { PageHeader } from "./_components/PageHeader";
import { Card, SampleTag } from "./_components/ui";
import { A } from "./_components/nav";

/** Plain counts, no chart colours (AILA palette only). */
function Counts({ title, data }: { title: string; data: [string, number][] }) {
  const total = data.reduce((n, [, v]) => n + v, 0);
  return (
    <Card title={title} action={<span className="text-[13px] text-muted">{total} total</span>}>
      <dl className="grid grid-cols-2 gap-x-8 gap-y-2 text-[14px]">
        {data.map(([k, v]) => <div key={k} className="flex justify-between gap-3"><dt>{k}</dt><dd className="font-semibold text-heading">{v}</dd></div>)}
      </dl>
    </Card>
  );
}

export default function Dashboard() {
  const contracts = useStore((s) => s.contracts);
  const approvals = useStore((s) => s.approvals);
  const variations = useStore((s) => s.variations);
  const pendingSig = contracts.filter((c) => c.status === "Pending signatures");
  const tiles: [string, number, string][] = [
    ["Pending signatures", pendingSig.length, `${A}/contracts`],
    ["Pending approvals", approvals.filter((a) => a.status === "Awaiting review").length, `${A}/approvals`],
    ["Active contracts", contracts.filter((c) => c.status === "Active").length, `${A}/contracts`],
    ["Open variations", variations.filter((v) => v.status === "Requested").length, `${A}/variations`],
  ];
  const statuses = ["Pending signatures", "Draft", "Issued", "Active", "Signed", "Completed", "Withdrawn"] as const;
  const ending = contracts.filter((c) => c.type === "Project Description" && ["Active", "Signed"].includes(c.status) && c.end >= TODAY).sort((a, b) => a.end.localeCompare(b.end)).slice(0, 4);
  const recent = [...contracts].sort((a, b) => b.start.localeCompare(a.start)).slice(0, 4);
  const row = "block py-2.5 hover:bg-surface-2 -mx-2 px-2 rounded-[6px]";
  return (
    <>
      <PageHeader title="Dashboard" badge={<SampleTag />} primary={<ButtonLink icon={Plus} href={`${A}/contracts/new`}>New Contract</ButtonLink>} />
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {tiles.map(([label, n, href]) => (
          <Link key={label} href={href} className="rounded-[12px] bg-surface p-5 hover:bg-tint"><p className="text-[32px] font-bold text-heading leading-none">{n}</p><p className="text-[14px] mt-2">{label}</p></Link>
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <Counts title="Contracts by status" data={statuses.map((s) => [contractStatusLabel(s), contracts.filter((c) => c.status === s).length] as [string, number]).filter(([, v]) => v > 0)} />
        <Counts title="Companies by tier" data={MEMBERSHIPS.map((m) => [m, companies.filter((c) => c.tier === m).length] as [string, number]).filter(([, v]) => v > 0)} />
      </div>
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <Card title="Ending soon">
          {ending.map((c) => <Link key={c.id} href={`${A}/contracts?id=${c.id}`} className={row}><p className="font-semibold text-[14px] text-heading truncate">{c.title}</p><p className="text-[13px] text-muted">{companyName(c.companyId)}, ends {ukDate(c.end)}</p></Link>)}
        </Card>
        <Card title="Recent activity">
          {recent.map((c) => <Link key={c.id} href={`${A}/contracts?id=${c.id}`} className={row}><p className="font-semibold text-[14px] text-heading truncate">{c.type}, {companyName(c.companyId)}</p><p className="text-[13px] text-muted">{c.title}, {ukDate(c.start)}</p></Link>)}
        </Card>
      </div>
      <Card title="Awaiting signature" action={<Link href={`${A}/contracts`} className="text-[13px] font-semibold text-primary hover:underline">View all</Link>}>
        <div className="overflow-x-auto"><table className="w-full text-[13px]">
          <thead><tr className="text-left text-muted">{["Document", "Type", "Parties", "Date", "Awaiting"].map((h) => <th key={h} className="px-3 py-2 font-semibold">{h}</th>)}</tr></thead>
          <tbody>{pendingSig.map((c) => { const s = signingFor(c); return (
            <tr key={c.id} className="border-t border-line"><td className="px-3 py-2.5"><Link href={`${A}/contracts?id=${c.id}`} className="font-semibold hover:underline">{c.title}</Link></td><td className="px-3">{c.type}</td><td className="px-3">UCL, {companyName(c.companyId)}</td><td className="px-3">{ukDate(c.start)}</td><td className="px-3">{[!s?.university && "University", !s?.organisation && "Organisation"].filter(Boolean).join(", ")}</td></tr>
          ); })}</tbody>
        </table></div>
      </Card>
    </>
  );
}
