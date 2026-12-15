import Link from "next/link";
import { PageHeader } from "../../_components/PageHeader";
import { Card, SampleTag } from "../../_components/ui";
import { A } from "../../_components/nav";

export function NewContractFrame({ title, crumb, secondary, footer, children }: { title: string; crumb: string; secondary?: React.ReactNode; footer: React.ReactNode; children: React.ReactNode }) {
  return (
    <>
      <Link href={`${A}/contracts/new`} className="inline-flex items-center gap-1.5 text-[13px] text-muted hover:text-primary mb-2">Back to contract types</Link>
      <PageHeader title={title} badge={<SampleTag />} more={secondary}
        crumbs={[{ label: "Contracts", href: `${A}/contracts` }, { label: "New Contract", href: `${A}/contracts/new` }, { label: crumb }]} />
      <div className="max-w-[880px] space-y-8">{children}<div className="flex justify-end gap-3">{footer}</div></div>
    </>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <Card title={title}><div className="grid sm:grid-cols-2 gap-4">{children}</div></Card>;
}
