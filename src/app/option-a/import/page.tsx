"use client";
import Link from "next/link";
import { ButtonLink } from "@/kit/ui/Button";
import { PageHeader } from "../_components/PageHeader";
import { Card, SampleTag, Tabs, useTab } from "../_components/ui";
import { A } from "../_components/nav";

const CHOICES = [
  { title: "Framework Agreement", body: "Master agreement", type: "framework" },
  { title: "Project Description", body: "Project placement", type: "project" },
  { title: "Student Agreement", body: "Placement and confidentiality", type: "student" },
];

export default function ImportContract() {
  const tab = useTab(["one", "several"]);
  return (
    <>
      <PageHeader title="Import Contract" badge={<SampleTag />} />
      <Tabs base={`${A}/import`} active={tab} tabs={[{ key: "one", label: "One contract" }, { key: "several", label: "Several contracts" }]} />
      <Card title={tab === "one" ? "Contract type" : "Contract types"}>
                <ul className="max-w-[720px] divide-y divide-line border-y border-line">{CHOICES.map((c) => (
          <li key={c.title}><Link href={tab === "one" ? `${A}/contracts/new/${c.type}` : `${A}/bulk-upload?type=${c.type}`} className="flex items-center gap-4 px-2 py-4 hover:bg-tint">
            <span className="flex-1"><span className="block font-semibold text-[15px]">{c.title}</span><span className="block text-[13px] text-muted">{c.body}</span></span>
          </Link></li>
        ))}</ul>
        <div className="mt-5"><ButtonLink variant="secondary" href={`${A}/contracts`}>Cancel</ButtonLink></div>
      </Card>
    </>
  );
}
