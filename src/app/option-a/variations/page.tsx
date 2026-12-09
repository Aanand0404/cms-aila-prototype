"use client";
import Link from "next/link";
import { Plus, Info, GitPullRequestArrow } from "lucide-react";
import { useStore } from "@/kit/data/store";
import { contracts, companyName, ukDate } from "@/kit/data/sample";
import { variationKind } from "@/kit/data/cms";
import { Button } from "@/kit/ui/Button";
import { StatusPill } from "@/kit/ui/Pill";
import { EmptyState } from "@/kit/ui/States";
import { useAssistant } from "../_assistant/AssistantProvider";
import { PageHeader } from "../_components/PageHeader";
import { Card, SampleTag, Tabs, useTab } from "../_components/ui";
import { A } from "../_components/nav";

export default function Variations() {
  const all = useStore((s) => s.variations);
  const tab = useTab(["field", "agreements"]);
  const { openPanel } = useAssistant();
  const field = all.filter((v) => variationKind[v.id] !== "Agreement");
  const agreements = all.filter((v) => variationKind[v.id] === "Agreement");
  const rows = tab === "field" ? field : agreements;
  return (
    <>
      <PageHeader title="Variations" badge={<SampleTag />} subtitle="Changes to dates, hours, location and contact details on an issued document."
        primary={<Button icon={Plus} onClick={() => openPanel()}>Request a change</Button>} />
      <div className="flex items-start gap-3">
        <Tabs base={`${A}/variations`} active={tab} tabs={[{ key: "field", label: "Field variations", count: field.length }, { key: "agreements", label: "Variation Agreements", count: agreements.length }]} />
        <span className="mt-2 text-muted" title="Field variations change dates, hours, location or contacts. Variation Agreements change contract terms and need signing."><Info size={18} aria-label="About variations" /></span>
      </div>
      <Card>
        {rows.length === 0 ? <EmptyState icon={GitPullRequestArrow} message="No variations requested." actionLabel="Request a change" onAction={() => openPanel()} /> : (
          <div className="overflow-x-auto -mx-5"><table className="w-full text-[13px] min-w-[760px]">
            <thead><tr className="text-left text-muted bg-surface-2">{["Reference", "Change", "Document", "Organisation", "Requested", "By", "Status"].map((h) => <th key={h} className="px-5 py-2.5 font-semibold">{h}</th>)}</tr></thead>
            <tbody>{rows.map((v) => { const k = contracts.find((c) => c.id === v.contractId); return (
              <tr key={v.id} className="border-t border-line"><td className="px-5 py-3 font-semibold">{v.ref}</td><td className="px-5">{v.change}</td>
                <td className="px-5">{k ? <Link href={`${A}/contracts?id=${k.id}`} className="hover:underline">{k.ref}</Link> : "None"}</td><td className="px-5">{k ? companyName(k.companyId) : "None"}</td>
                <td className="px-5">{ukDate(v.requested)}</td><td className="px-5">{v.by}</td><td className="px-5"><StatusPill status={v.status} /></td></tr>); })}</tbody>
          </table></div>
        )}
      </Card>
    </>
  );
}
