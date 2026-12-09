"use client";
import { useState } from "react";
import { Download, Info } from "lucide-react";
import { companies, companyName, ukDate } from "@/kit/data/sample";
import { deviations } from "@/kit/data/cms";
import { Button } from "@/kit/ui/Button";
import { Pill } from "@/kit/ui/Pill";
import { useToast } from "@/kit/ui/Toast";
import { PageHeader } from "../_components/PageHeader";
import { Card, SampleTag } from "../_components/ui";

const HEAD = ["Organisation", "Instrument", "Clause", "Topic", "Standard position", "Agreed deviation", "Playbook rule", "Approved by", "Tier", "Date"];

export default function Compliance() {
  const [org, setOrg] = useState("");
  const toast = useToast();
  const rows = deviations.filter((d) => !org || d.companyId === org);
  const csv = () => {
    const esc = (s: string) => `"${s.replace(/"/g, '""')}"`;
    const body = [HEAD, ...rows.map((d) => [companyName(d.companyId), d.instrument, d.clause, d.topic, d.standard, d.deviation, d.rule, d.approvedBy, d.tier, ukDate(d.date)])].map((r) => r.map(esc).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([body], { type: "text/csv" }));
    const a = document.createElement("a"); a.href = url; a.download = "compliance-register-sample.csv"; a.click(); URL.revokeObjectURL(url);
    toast.success(`Downloaded ${rows.length} rows (sample data).`);
  };
  return (
    <>
      <PageHeader title="Compliance" badge={<SampleTag />} subtitle="Every agreed deviation from the standard terms, who approved it and under which playbook rule." primary={<Button icon={Download} onClick={csv}>Download CSV</Button>} />
      <div className="flex items-center gap-3 mb-4">
        <label htmlFor="f-org" className="sr-only">Organisation</label>
        <select id="f-org" value={org} onChange={(e) => setOrg(e.target.value)} className="h-10 rounded-[6px] border border-line bg-surface px-3 text-[14px]"><option value="">All organisations</option>{companies.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
        <span className="text-muted" title="Rows appear here once an approval is granted."><Info size={18} aria-label="About the register" /></span>
      </div>
      <Card>
        <div className="overflow-x-auto -mx-5"><table className="w-full text-[13px] min-w-[1180px]">
          <thead><tr className="text-left text-muted bg-surface-2">{HEAD.map((h) => <th key={h} className="px-4 py-2.5 font-semibold">{h}</th>)}</tr></thead>
          <tbody>{rows.map((d) => (
            <tr key={d.id} className="border-t border-line align-top">
              <td className="px-4 py-3 font-semibold">{companyName(d.companyId)}</td><td className="px-4 py-3"><Pill tone="blue">{d.instrument}</Pill></td><td className="px-4 py-3">{d.clause}</td>
              <td className="px-4 py-3">{d.topic}</td><td className="px-4 py-3 text-muted">{d.standard}</td><td className="px-4 py-3">{d.deviation}</td><td className="px-4 py-3 text-muted">{d.rule}</td>
              <td className="px-4 py-3">{d.approvedBy}</td><td className="px-4 py-3"><Pill tone={d.tier === "admin" ? "lilac" : "green"}>{d.tier}</Pill></td><td className="px-4 py-3 whitespace-nowrap">{ukDate(d.date)}</td>
            </tr>
          ))}</tbody>
        </table></div>
        {rows.length === 0 && <p className="py-6 text-center text-muted text-[14px]">No agreed deviations for this organisation.</p>}
      </Card>
    </>
  );
}
