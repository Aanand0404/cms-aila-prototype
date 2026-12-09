"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Download, ExternalLink, RefreshCw, Send, SearchX, CheckCircle2, Clock } from "lucide-react";
import { companyName, ukDate } from "@/kit/data/sample";
import { useStore } from "@/kit/data/store";
import { ANNEXES, TRACKS, contractStatusLabel, signingFor } from "@/kit/data/cms";
import type { Contract } from "@/kit/data/types";
import { Button } from "@/kit/ui/Button";
import { MoreMenu } from "@/kit/ui/MoreMenu";
import { StatusPill } from "@/kit/ui/Pill";
import { EmptyState } from "@/kit/ui/States";
import { useToast } from "@/kit/ui/Toast";
import { PageHeader } from "../_components/PageHeader";
import { Card, Facts, SampleTag } from "../_components/ui";
import { A } from "../_components/nav";

const TABS = ["Document", "Edit details", "Edit terms", "Variation Agreements", "Version history", "Projects"] as const;

export function ContractDetail({ contract: c }: { contract?: Contract }) {
  const toast = useToast();
  const all = useStore((s) => s.contracts);
  const [tab, setTab] = useState<(typeof TABS)[number]>("Document");
  const crumbs = [{ label: "Contracts", href: `${A}/contracts` }, { label: c?.type ?? "Contract" }];
  const back = <Link href={`${A}/contracts`} className="inline-flex items-center gap-1.5 text-[13px] text-muted hover:text-primary mb-2"><ArrowLeft size={15} aria-hidden />Back to Contracts</Link>;
  if (!c) return <>{back}<PageHeader title="Contract not found" crumbs={crumbs} /><EmptyState icon={SearchX} message="This contract does not exist or was removed." actionLabel="Back to Contracts" href={`${A}/contracts`} /></>;
  const sign = signingFor(c);
  const related = all.filter((k) => k.companyId === c.companyId && k.id !== c.id);
  const counts: Record<string, number> = { "Variation Agreements": related.filter((k) => k.type === "Variation Agreement").length, "Version history": 2, Projects: related.filter((k) => k.type === "Project Description").length };
  const primary = sign && !(sign.university && sign.organisation)
    ? <Button icon={Send} onClick={() => toast.success("Signature request sent again (sample).")}>Resend for signature</Button>
    : <Button icon={Download} onClick={() => toast.success(`${c.ref}.pdf downloaded (sample).`)}>Download</Button>;
  return (
    <>
      {back}
      <PageHeader crumbs={crumbs} title={`${c.type}, ${companyName(c.companyId)}`} subtitle={`${c.ref} · dated ${ukDate(c.start)} · generation 2026`}
        badge={<><StatusPill status={contractStatusLabel(c.status)} /><SampleTag /></>} primary={primary}
        more={<MoreMenu items={[{ label: "Open", icon: ExternalLink, onSelect: () => toast.success("Document opened (sample).") }, { label: "Download", icon: Download, onSelect: () => toast.success(`${c.ref}.pdf downloaded (sample).`) }]} />} />
      <div className="grid xl:grid-cols-2 gap-6 mb-6">
        <Card title="Annexes in force"><ul className="text-[14px] space-y-1.5">{ANNEXES.map((x) => <li key={x}>{x}</li>)}</ul>
          <h3 className="text-[13px] font-semibold text-muted mt-4 mb-1.5">Project tracks available</h3>
          <ul className="text-[14px] space-y-1">{TRACKS.map((t, i) => <li key={t}>{t}{i === 2 && <span className="ml-2 text-[12px] text-muted">(locked)</span>}</li>)}</ul></Card>
        <Card title="Signing progress" action={sign && <Button variant="secondary" icon={RefreshCw} onClick={() => toast.success("Signing status refreshed (sample).")}>Refresh</Button>}>
          {!sign ? <p className="text-[14px] text-muted">Not sent for signature yet.</p> : (
            <>
              {!(sign.university && sign.organisation) && <p className="rounded-[8px] bg-warning-tint text-warning text-[13px] px-3 py-2 mb-3">Sent for e-signature, awaiting {[!sign.university && "University", !sign.organisation && "Organisation"].filter(Boolean).join(", ")}.</p>}
              {([["University", sign.university], ["Organisation", sign.organisation]] as [string, boolean][]).map(([who, done]) => (
                <p key={who} className="flex items-center gap-2 py-2 border-t border-line first:border-0 text-[14px]">{done ? <CheckCircle2 size={16} className="text-primary" aria-hidden /> : <Clock size={16} className="text-warning" aria-hidden />}<b>{who}</b><span className="text-muted">{done ? "Signed" : `Awaiting ${who.toLowerCase()} signature`}</span></p>
              ))}
            </>
          )}
        </Card>
      </div>
      <div role="tablist" aria-label="Contract sections" className="flex flex-wrap gap-1 border-b border-line mb-5">
        {TABS.map((t) => <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`h-10 px-3 text-[14px] -mb-px border-b-2 ${tab === t ? "border-primary text-heading font-semibold" : "border-transparent text-muted hover:text-heading"}`}>{t}{counts[t] !== undefined && ` (${counts[t]})`}</button>)}
      </div>
      <Card>
        <div className="pt-4">
          {tab === "Document" && <Facts items={[["Reference", c.ref], ["Organisation", companyName(c.companyId)], ["Start", ukDate(c.start)], ["End", ukDate(c.end)], ["Owner", c.owner], ["Status", contractStatusLabel(c.status)]]} />}
          {(tab === "Edit details" || tab === "Edit terms") && <p className="text-[14px] text-muted">{tab} opens the editable {tab === "Edit terms" ? "clauses" : "party and date fields"} of this document. In this prototype it is read-only sample data.</p>}
          {tab === "Version history" && <ul className="text-[14px] space-y-2"><li>Version 2: issued for signature, {ukDate(c.start)}, {c.owner}</li><li>Version 1: draft created, {ukDate(c.start)}, {c.owner}</li></ul>}
          {(tab === "Variation Agreements" || tab === "Projects") && (() => { const l = related.filter((k) => k.type === (tab === "Projects" ? "Project Description" : "Variation Agreement")); return l.length === 0 ? <p className="text-[14px] text-muted">None yet.</p> : <ul>{l.map((k) => <li key={k.id} className="py-2 border-t border-line first:border-0 flex gap-3"><Link href={`${A}/contracts?id=${k.id}`} className="flex-1 font-semibold text-[14px] hover:underline">{k.title}</Link><StatusPill status={contractStatusLabel(k.status)} /></li>)}</ul>; })()}
        </div>
      </Card>
    </>
  );
}
