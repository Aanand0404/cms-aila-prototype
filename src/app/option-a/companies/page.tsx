"use client";
import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Plus, Eye } from "lucide-react";
import { companies as seed } from "@/kit/data/sample";
import { companyCounts, companyFacts, COURSES, MEMBERSHIPS } from "@/kit/data/cms";
import type { Company } from "@/kit/data/types";
import { Button } from "@/kit/ui/Button";
import { Pill } from "@/kit/ui/Pill";
import { PageHeader } from "../_components/PageHeader";
import { Card, Pager, SampleTag } from "../_components/ui";
import { A } from "../_components/nav";
import { CompanyDetail } from "./CompanyDetail";
import { AddCompanyDialog } from "./AddCompanyDialog";

const tierTone = { Platinum: "lilac", Gold: "amber", Silver: "blue", Bronze: "amber" } as const;
const sel = "h-10 rounded-[6px] border border-line bg-surface px-3 text-[14px]";

export default function Companies() {
  const id = useSearchParams().get("id");
  const [list, setList] = useState<Company[]>(seed);
  const [tier, setTier] = useState("");
  const [course, setCourse] = useState("");
  const [adding, setAdding] = useState(false);
  if (id) return <CompanyDetail company={list.find((c) => c.id === id)} />;
  const rows = list.filter((c) => (!tier || c.tier === tier) && (!course || companyFacts[c.id]?.course === course));
  return (
    <>
      <PageHeader title="Companies" badge={<SampleTag />} subtitle="Organisations with a framework agreement, their projects and students."
        primary={<Button icon={Plus} onClick={() => setAdding(true)}>Add company</Button>} />
      <div className="flex flex-wrap gap-3 mb-4">
        <label className="sr-only" htmlFor="f-tier">Membership</label>
        <select id="f-tier" className={sel} value={tier} onChange={(e) => setTier(e.target.value)}><option value="">All memberships</option>{MEMBERSHIPS.map((m) => <option key={m}>{m}</option>)}</select>
        <label className="sr-only" htmlFor="f-course">Course</label>
        <select id="f-course" className={sel} value={course} onChange={(e) => setCourse(e.target.value)}><option value="">All courses</option>{COURSES.map((m) => <option key={m}>{m}</option>)}</select>
      </div>
      <Card>
        <div className="overflow-x-auto -mx-5"><table className="w-full text-[13px] min-w-[860px]">
          <thead><tr className="text-left text-muted bg-surface-2">{["Company", "Legal name", "Frameworks", "Projects", "Students", "Membership", "Action"].map((h) => <th key={h} className="px-5 py-2.5 font-semibold">{h}</th>)}</tr></thead>
          <tbody>{rows.map((c) => { const n = companyCounts(c.id); return (
            <tr key={c.id} className="border-t border-line hover:bg-surface-2">
              <td className="px-5 py-3"><Link href={`${A}/companies?id=${c.id}`} className="font-semibold text-heading hover:underline">{c.name}</Link></td>
              <td className="px-5">{c.legalName}</td><td className="px-5">{n.frameworks}</td><td className="px-5">{n.projects}</td><td className="px-5">{n.students}</td>
              <td className="px-5"><Pill tone={tierTone[c.tier as keyof typeof tierTone] ?? "grey"}>{c.tier}</Pill></td>
              <td className="px-5"><Link href={`${A}/companies?id=${c.id}`} title="View company" aria-label={`View ${c.name}`} className="inline-flex w-8 h-8 items-center justify-center rounded-[6px] border border-line hover:bg-surface"><Eye size={16} aria-hidden /></Link></td>
            </tr>); })}</tbody>
        </table></div>
        {rows.length === 0 && <p className="py-6 text-center text-muted text-[14px]">No companies match these filters.</p>}
        <Pager shown={rows.length} total={rows.length} />
      </Card>
      <AddCompanyDialog open={adding} onClose={() => setAdding(false)} onAdd={(c) => setList((l) => [c, ...l])} />
    </>
  );
}
