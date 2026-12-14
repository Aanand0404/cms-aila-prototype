"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Pencil, GraduationCap } from "lucide-react";
import { setStudent, useStore } from "@/kit/data/store";
import { companyName, complianceDocs, ukDate } from "@/kit/data/sample";
import { placementsFor, studentFacts } from "@/kit/data/cms";
import type { Student } from "@/kit/data/types";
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

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function EditStudent({ s, open, onClose }: { s: Student; open: boolean; onClose: () => void }) {
  const companies = useStore((x) => x.companies);
  const [form, setForm] = useState({ name: s.name, email: s.email, degree: s.degree, companyId: s.companyId, status: s.status });
  const [tried, setTried] = useState(false);
  const { success: toast } = useToast();
  const errors = { name: form.name.trim().length < 2 ? "Enter the student's full name" : "", email: EMAIL.test(form.email) ? "" : "Enter an email address like name@ucl.ac.uk" };
  const save = () => {
    setTried(true);
    if (errors.name || errors.email) return;
    setStudent(s.id, { ...form, name: form.name.trim(), status: form.status as Student["status"] });
    toast(`${form.name.trim()} updated`);
    onClose();
  };
  return (
    <SidePanel open={open} onClose={onClose} title="Edit student" description={s.name}
      footer={<><Button onClick={save}>Save changes</Button><Button variant="secondary" onClick={onClose}>Cancel</Button></>}>
      <div className="space-y-4">
        <TextField id="st-name" label="Full name" required value={form.name} error={tried ? errors.name : ""} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <TextField id="st-email" label="Email" type="email" required value={form.email} error={tried ? errors.email : ""} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <TextField id="st-degree" label="Degree" value={form.degree} onChange={(e) => setForm({ ...form, degree: e.target.value })} />
        <SelectField id="st-company" label="Company" value={form.companyId} options={companies.map((c) => ({ value: c.id, label: c.name }))} onChange={(e) => setForm({ ...form, companyId: e.target.value })} />
        <SelectField id="st-status" label="Status" value={form.status} options={["Active", "Pending", "Completed", "Withdrawn"]} onChange={(e) => setForm({ ...form, status: e.target.value as Student["status"] })} />
      </div>
    </SidePanel>
  );
}

function StudentRecord({ s }: { s: Student }) {
  const [editing, setEditing] = useState(false);
  const f = studentFacts(s);
  const docs = complianceDocs.filter((d) => d.subjectType === "Student" && d.subjectId === s.id);
  const placements = placementsFor(s);
  return (
    <RecordCard title={s.name} meta={`${s.degree} · ${companyName(s.companyId)}`} status={s.status}
      action={<Button icon={Pencil} onClick={() => setEditing(true)}>Edit details</Button>}>
      <section>
        <Facts facts={[
          { label: "Email", value: s.email },
          { label: "Company", value: <Link className="text-primary hover:underline" href={recordHref("companies", s.companyId)}>{companyName(s.companyId)}</Link> },
          { label: "Start date", value: ukDate(s.startDate) },
          { label: "Placement", value: f.placement },
        ]} />
        <MoreDetails facts={[{ label: "Student ID", value: f.studentId }, { label: "Phone", value: f.phone }, { label: "Compliance", value: s.compliance }]} />
      </section>
      {docs.length > 0 && (
        <section>
          <SectionTitle>Compliance</SectionTitle>
          <ul className="divide-y divide-line rounded-card border border-line">
            {docs.map((d) => (
              <li key={d.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                <span className="text-copy text-heading">{d.title}</span><Status status={d.status} />
              </li>
            ))}
          </ul>
        </section>
      )}
      {placements.length > 0 && (
        <section>
          <SectionTitle>Contracts</SectionTitle>
          <RowList label="Contracts for this student">
            {placements.map((c) => <ListRow key={c.id} title={c.title} meta={`${c.ref} · ends ${ukDate(c.end)}`} status={c.status} href={recordHref("contracts", c.id)} />)}
          </RowList>
        </section>
      )}
      <Timeline recordId={s.id} />
      {editing && <EditStudent s={s} open={editing} onClose={() => setEditing(false)} />}
    </RecordCard>
  );
}

/** Students: list and record side by side. One primary action: edit the chosen record. */
export default function StudentsPage() {
  const params = useSearchParams();
  const all = useStore((x) => x.students);
  const [filter, setFilter] = useState<"all" | "attention">("all");
  const list = useMemo(() => (filter === "all" ? all : all.filter((s) => s.compliance !== "Compliant")), [all, filter]);
  const id = params.get("id");
  const selected = pick(list, id) ?? pick(all, id);
  return (
    <div className="mx-auto max-w-page">
      <PageHeader title="Students" description={`${all.length} students on placement programmes`} />
      <Loadable empty="No students yet. Import a list from Upload and import." emptyIcon={GraduationCap}>
        <SplitView hasSelection={!!id} backHref={to("students")} backLabel="All students"
          list={
            <ListColumn filters={<Segmented label="Filter students" value={filter} onChange={setFilter} options={[{ value: "all", label: "All", count: all.length }, { value: "attention", label: "Compliance gaps", count: all.filter((s) => s.compliance !== "Compliant").length }]} />}>
              <RowList label="Students">
                {list.map((s) => (
                  <ListRow key={s.id} title={s.name} meta={companyName(s.companyId)} aside={s.compliance !== "Compliant" ? `Compliance ${s.compliance.toLowerCase()}` : undefined} href={recordHref("students", s.id)} selected={selected?.id === s.id} />
                ))}
              </RowList>
            </ListColumn>
          }
          detail={selected && <StudentRecord key={selected.id} s={selected} />}
        />
      </Loadable>
    </div>
  );
}
