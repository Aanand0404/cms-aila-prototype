"use client";
import Link from "next/link";
import { Building2, FileText, GraduationCap, ChevronRight } from "lucide-react";
import { ButtonLink } from "@/kit/ui/Button";
import { PageHeader } from "../_components/PageHeader";
import { Card, SampleTag, Tabs, useTab } from "../_components/ui";
import { A } from "../_components/nav";

const CHOICES = [
  { icon: Building2, title: "Framework Agreement", body: "An executed master agreement.", type: "framework" },
  { icon: FileText, title: "Project Description", body: "An executed tri-party project placement.", type: "project" },
  { icon: GraduationCap, title: "Student Agreement", body: "An executed placement and confidentiality undertaking.", type: "student" },
];

export default function ImportContract() {
  const tab = useTab(["one", "several"]);
  return (
    <>
      <PageHeader title="Import Contract" badge={<SampleTag />} subtitle="Bring in a contract that was already signed outside the CMS." />
      <Tabs base={`${A}/import`} active={tab} tabs={[{ key: "one", label: "One contract" }, { key: "several", label: "Several contracts" }]} />
      <Card title={tab === "one" ? "Import contract" : "Import several contracts"}>
        <p className="text-[13px] text-muted mb-4">{tab === "one" ? "What kind of executed contract are you importing?" : "Upload one file per type. Every file is checked before anything is created."}</p>
        <ul className="grid gap-3 max-w-[720px]">{CHOICES.map((c) => (
          <li key={c.title}><Link href={tab === "one" ? `${A}/contracts/new/${c.type}` : `${A}/bulk-upload?type=${c.type}`} className="flex items-center gap-4 rounded-[10px] border border-line p-4 hover:border-primary hover:bg-tint">
            <c.icon size={20} className="text-primary" aria-hidden /><span className="flex-1"><span className="block font-semibold text-[15px]">{c.title}</span><span className="block text-[13px] text-muted">{c.body}</span></span><ChevronRight size={18} aria-hidden />
          </Link></li>
        ))}</ul>
        <div className="mt-5"><ButtonLink variant="secondary" href={`${A}/contracts`}>Cancel</ButtonLink></div>
      </Card>
    </>
  );
}
