"use client";
import Link from "next/link";
import { History, Award, Pencil, Trash2, Plus, SearchX } from "lucide-react";
import { contracts, students, ukDate } from "@/kit/data/sample";
import { companyFacts, contractStatusLabel } from "@/kit/data/cms";
import type { Company } from "@/kit/data/types";
import { Button, ButtonLink } from "@/kit/ui/Button";
import { MoreMenu } from "@/kit/ui/MoreMenu";
import { Pill, StatusPill } from "@/kit/ui/Pill";
import { EmptyState } from "@/kit/ui/States";
import { useToast } from "@/kit/ui/Toast";
import { PageHeader } from "../_components/PageHeader";
import { Card, Facts, SampleTag } from "../_components/ui";
import { A } from "../_components/nav";

export function CompanyDetail({ company: c }: { company?: Company }) {
  const toast = useToast();
  const crumbs = [{ label: "Companies", href: `${A}/companies` }, { label: "Company" }];
  if (!c) return <><PageHeader title="Company not found" crumbs={crumbs} /><EmptyState icon={SearchX} message="This company does not exist or was removed." actionLabel="Back to Companies" href={`${A}/companies`} /></>;
  const f = companyFacts[c.id];
  const frameworks = contracts.filter((k) => k.companyId === c.id && k.type === "Framework Agreement");
  const projects = contracts.filter((k) => k.companyId === c.id && k.type === "Project Description");
  const placed = students.filter((s) => s.companyId === c.id);
  const soon = (what: string) => () => toast.success(`${what} opens here in the full build (sample).`);
  return (
    <>
      <PageHeader title={c.name} crumbs={crumbs} subtitle={c.legalName} badge={<><Pill tone="lilac">{c.tier}</Pill><SampleTag /></>}
        primary={<Button icon={Pencil} onClick={soon("Edit company")}>Edit</Button>}
        more={<MoreMenu items={[{ label: "View history", icon: History, onSelect: soon("History") }, { label: "Assign membership", icon: Award, onSelect: soon("Assign membership") }, { label: "Delete", icon: Trash2, danger: true, onSelect: soon("Delete (with confirmation)") }]} />} />
      <Card className="mb-6"><div className="pt-4"><Facts items={f ? [
        ["Country of registration", f.country], ["Company number", f.companyNumber], ["Registered office", f.registeredOffice],
        ["Authorised signatory", `${f.signatory}, ${f.designation}`], ["Signatory email", f.signatoryEmail], ["Signatory contact number", `${f.phoneCode} ${f.phone}`],
      ] : [["Legal name", c.legalName]]} /></div></Card>
      <Card className="mb-6" title={`Framework Agreements (${frameworks.length})`} action={<ButtonLink variant="secondary" icon={Plus} href={`${A}/contracts/new/framework?company=${c.id}`}>New framework</ButtonLink>}>
        {frameworks.length === 0 ? <p className="text-muted text-[14px]">No framework agreements yet.</p> : (
          <table className="w-full text-[13px]"><thead><tr className="text-left text-muted">{["Reference", "Date", "Status"].map((h) => <th key={h} className="py-2 font-semibold">{h}</th>)}</tr></thead>
            <tbody>{frameworks.map((k) => <tr key={k.id} className="border-t border-line"><td className="py-2.5"><Link href={`${A}/contracts?id=${k.id}`} className="font-semibold hover:underline">{k.ref}</Link></td><td>{ukDate(k.start)}</td><td><StatusPill status={contractStatusLabel(k.status)} /></td></tr>)}</tbody></table>
        )}
      </Card>
      <div className="grid lg:grid-cols-2 gap-6">
        <Card title={`Project Descriptions (${projects.length})`}>{projects.length === 0 ? <p className="text-muted text-[14px]">No project descriptions yet.</p> : <ul>{projects.map((k) => <li key={k.id} className="border-t border-line first:border-0 py-2.5 flex gap-2"><Link href={`${A}/contracts?tab=projects&id=${k.id}`} className="flex-1 font-semibold text-[14px] hover:underline">{k.title}</Link><StatusPill status={contractStatusLabel(k.status)} /></li>)}</ul>}</Card>
        <Card title={`Students (${placed.length})`}>{placed.length === 0 ? <p className="text-muted text-[14px]">No students placed yet.</p> : <ul>{placed.map((s) => <li key={s.id} className="border-t border-line first:border-0 py-2.5"><Link href={`${A}/students?id=${s.id}`} className="font-semibold text-[14px] hover:underline">{s.name}</Link><span className="text-[12px] text-muted ml-2">{s.degree}</span></li>)}</ul>}</Card>
      </div>
    </>
  );
}
