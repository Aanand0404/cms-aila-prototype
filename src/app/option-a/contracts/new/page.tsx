import Link from "next/link";
import { PageHeader } from "../../_components/PageHeader";
import { A } from "../../_components/nav";

const TYPES = [
  { n: 1, href: "framework", title: "Framework Agreement", parties: "UCL and Company", body: "Master agreement." },
  { n: 2, href: "project", title: "Project Description", parties: "UCL, Company, Student", body: "Tri-party project placement." },
  { n: 3, href: "student", title: "Student Agreement", parties: "UCL and Student", body: "Placement and confidentiality." },
];

export default function NewContract() {
  return (
    <>
      <Link href={`${A}/contracts`} className="inline-flex items-center gap-1.5 text-[13px] text-muted hover:text-primary mb-2">Back to Contracts</Link>
      <PageHeader title="What are you creating?" crumbs={[{ label: "Contracts", href: `${A}/contracts` }, { label: "New Contract" }]} />
      <ul className="max-w-[760px] divide-y divide-line border-y border-line">
        {TYPES.map((t) => (
          <li key={t.n}><Link href={`${A}/contracts/new/${t.href}`} className="flex items-center gap-4 px-2 py-4 hover:bg-tint">
            <span className="w-10 h-10 rounded-full bg-tint text-primary font-bold flex items-center justify-center">{t.n}</span>
            <span className="flex-1"><span className="block font-bold text-[16px]">{t.title} <span className="text-[12px] font-semibold text-muted ml-1">{t.parties}</span></span><span className="block text-[13px] text-muted mt-0.5">{t.body}</span></span>
            
          </Link></li>
        ))}
      </ul>
    </>
  );
}
