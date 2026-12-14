"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Pencil, Building2 } from "lucide-react";
import { setCompany, useStore } from "@/kit/data/store";
import { complianceDocs, ukDate } from "@/kit/data/sample";
import { companyCounts, companyFacts } from "@/kit/data/cms";
import type { Company, Tier } from "@/kit/data/types";
import { Button } from "@/kit/ui/Button";
import { ListRow, RowList } from "@/kit/ui/ListRow";
import { SidePanel } from "@/kit/ui/SidePanel";
import { SelectField, TextField } from "@/kit/ui/Field";
import { useToast } from "@/kit/ui/Toast";
import { Status } from "@/kit/ui/Status";
import { PageHeader, SectionTitle } from "../_d1/PageHeader";
import { ListColumn, SplitView } from "../_d1/SplitView";
import { Facts, MoreDetails } from "../_d1/Facts";
import { Timeline } from "../_d1/Timeline";
import { RecordCard, pick } from "../_d1/RecordCard";
import { Segmented } from "../_d1/Segmented";
import { Loadable } from "../_d1/Loadable";
import { recordHref, to } from "../_d1/href";

function EditCompany({ c, onClose }: { c: Company; onClose: () => void }) {
  const [form, setForm] = useState({ name: c.name, contact: c.contact, sector: c.sector, tier: c.tier });
  const [tried, setTried] = useState(false);
  const { success: toast } = useToast();
  const nameErr = form.name.trim().length < 2 ? "Enter the company name" : "";
  const save = () => {
    setTried(true);
    if (nameErr) return;
    setCompany(c.id, { ...form, name: form.name.trim() });
    toast(`${form.name.trim()} updated`);
    onClose();
  };
  return (
    <SidePanel open onClose={onClose} title="Edit company" description={c.legalName}
      footer={<><Button onClick={save}>Save changes</Button><Button variant="secondary" onClick={onClose}>Cancel</Button></>}>
      <div className="space-y-4">
        <TextField id="co-name" label="Trading name" required value={form.name} error={tried ? nameErr : ""} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <TextField id="co-contact" label="Main contact" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} />
        <TextField id="co-sector" label="Sector" value={form.sector} onChange={(e) => setForm({ ...form, sector: e.target.value })} />
        <SelectField id="co-tier" label="Membership tier" value={form.tier} options={["Bronze", "Silver", "Platinum"]} onChange={(e) => setForm({ ...form, tier: e.target.value as Tier })} />
      </div>
    </SidePanel>
  );
}

function CompanyRecord({ c }: { c: Company }) {
  const [editing, setEditing] = useState(false);
  const contracts = useStore((x) => x.contracts);
  const f = companyFacts[c.id];
  const n = companyCounts(c.id);
  const docs = complianceDocs.filter((d) => d.subjectType === "Company" && d.subjectId === c.id);
  const mine = contracts.filter((k) => k.companyId === c.id);
  return (
    <RecordCard title={c.name} meta={`${c.sector} · ${c.tier} member · ${n.students} students`} status={c.compliance}
      action={<Button icon={Pencil} onClick={() => setEditing(true)}>Edit details</Button>}>
      <section>
        <Facts facts={[
          { label: "Main contact", value: c.contact },
          { label: "Signatory", value: f ? `${f.signatory}, ${f.designation}` : "Not recorded" },
          { label: "Legal name", value: c.legalName },
          { label: "Course", value: f?.course ?? "Not recorded" },
        ]} />
        {f && <MoreDetails facts={[{ label: "Company number", value: f.companyNumber }, { label: "Registered office", value: f.registeredOffice }, { label: "Signatory email", value: f.signatoryEmail }, { label: "Phone", value: `${f.phoneCode} ${f.phone}` }]} />}
      </section>
      {docs.length > 0 && (
        <section>
          <SectionTitle>Compliance</SectionTitle>
          <ul className="divide-y divide-line rounded-card border border-line">
            {docs.map((d) => (
              <li key={d.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                <span className="text-copy text-heading">{d.title}<span className="block text-meta text-muted">{d.expires ? `Expires ${ukDate(d.expires)}` : "Not on file"}</span></span>
                <Status status={d.status} />
              </li>
            ))}
          </ul>
        </section>
      )}
      {mine.length > 0 && (
        <section>
          <SectionTitle>Contracts</SectionTitle>
          <RowList label="Contracts with this company">
            {mine.map((k) => <ListRow key={k.id} title={k.title} meta={`${k.ref} · ${k.type}`} status={k.status} href={recordHref("contracts", k.id)} />)}
          </RowList>
        </section>
      )}
      <Timeline recordId={c.id} />
      {editing && <EditCompany c={c} onClose={() => setEditing(false)} />}
    </RecordCard>
  );
}

/** Companies: list and record side by side. One primary action: edit the chosen record. */
export default function CompaniesPage() {
  const params = useSearchParams();
  const all = useStore((x) => x.companies);
  const [filter, setFilter] = useState<"all" | "attention">("all");
  const list = useMemo(() => (filter === "all" ? all : all.filter((c) => c.compliance !== "Compliant")), [all, filter]);
  const id = params.get("id");
  const selected = pick(list, id) ?? pick(all, id);
  return (
    <div className="mx-auto max-w-page">
      <PageHeader title="Companies" description={`${all.length} partner companies`} />
      <Loadable empty="No companies yet." emptyIcon={Building2}>
        <SplitView hasSelection={!!id} backHref={to("companies")} backLabel="All companies"
          list={
            <ListColumn filters={<Segmented label="Filter companies" value={filter} onChange={setFilter} options={[{ value: "all", label: "All", count: all.length }, { value: "attention", label: "Compliance gaps", count: all.filter((c) => c.compliance !== "Compliant").length }]} />}>
              <RowList label="Companies">
                {list.map((c) => (
                  <ListRow key={c.id} title={c.name} meta={c.sector} aside={c.compliance !== "Compliant" ? `Compliance ${c.compliance.toLowerCase()}` : undefined} href={recordHref("companies", c.id)} selected={selected?.id === c.id} />
                ))}
              </RowList>
            </ListColumn>
          }
          detail={selected && <CompanyRecord key={selected.id} c={selected} />}
        />
      </Loadable>
    </div>
  );
}
