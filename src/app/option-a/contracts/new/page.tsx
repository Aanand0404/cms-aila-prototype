import Link from "next/link";
import { ArrowLeft, Building2, FileText, GraduationCap, ChevronRight } from "lucide-react";
import { PageHeader } from "../../_components/PageHeader";
import { A } from "../../_components/nav";

const TYPES = [
  { n: 1, href: "framework", icon: Building2, title: "Framework Agreement", parties: "UCL ↔ Company", body: "The master agreement that sets the standard terms for an organisation." },
  { n: 2, href: "project", icon: FileText, title: "Project Description", parties: "UCL ↔ Company ↔ Student", body: "The tri-party project placement, incorporating the project terms in force on the organisation's framework." },
  { n: 3, href: "student", icon: GraduationCap, title: "Student Agreement", parties: "UCL ↔ Student", body: "The placement and confidentiality undertaking, linked to a Project Description." },
];

export default function NewContract() {
  return (
    <>
      <Link href={`${A}/contracts`} className="inline-flex items-center gap-1.5 text-[13px] text-muted hover:text-primary mb-2"><ArrowLeft size={15} aria-hidden />Back to Contracts</Link>
      <PageHeader title="What are you creating?" crumbs={[{ label: "Contracts", href: `${A}/contracts` }, { label: "New Contract" }]} subtitle="Choose the contract type. Each has its own form and workflow." />
      <ul className="grid gap-4 max-w-[760px]">
        {TYPES.map((t) => (
          <li key={t.n}><Link href={`${A}/contracts/new/${t.href}`} className="flex items-center gap-4 rounded-[12px] border border-line bg-surface p-5 hover:border-primary hover:bg-tint">
            <span className="w-10 h-10 rounded-full bg-tint text-primary font-bold flex items-center justify-center">{t.n}</span>
            <t.icon size={22} className="text-primary" aria-hidden />
            <span className="flex-1"><span className="block font-bold text-[16px]">{t.title} <span className="text-[12px] font-semibold text-muted ml-1">{t.parties}</span></span><span className="block text-[13px] text-muted mt-0.5">{t.body}</span></span>
            <ChevronRight size={18} aria-hidden />
          </Link></li>
        ))}
      </ul>
    </>
  );
}
