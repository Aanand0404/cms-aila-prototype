"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { addApproval, addContract, useStore } from "@/kit/data/store";
import { TODAY, companyName, gbp, studentName, ukDate } from "@/kit/data/sample";
import type { ContractType } from "@/kit/data/types";
import { useRole } from "@/kit/role/RoleContext";
import { SelectField, TextField } from "@/kit/ui/Field";
import { useToast } from "@/kit/ui/Toast";
import { PageHeader } from "../../_d1/PageHeader";
import { ChoiceCards, ReviewList, Wizard } from "../../_d1/Wizard";
import { recordHref, to } from "../../_d1/href";

const TYPES: { value: ContractType; label: string; hint: string }[] = [
  { value: "Framework Agreement", label: "Framework Agreement", hint: "The umbrella agreement with a company. One per company." },
  { value: "Project Description", label: "Project Description", hint: "A project under a company's framework." },
  { value: "Student Agreement", label: "Student Agreement", hint: "Places one student on a project." },
];
const STEPS = ["Type", "Parties", "Terms", "Review"];

/** New contract wizard: one question per step, then a read-back before submitting for approval. */
export default function NewContractPage() {
  const router = useRouter();
  const { success: toast } = useToast();
  const { userName } = useRole();
  const companies = useStore((s) => s.companies);
  const students = useStore((s) => s.students);
  const [step, setStep] = useState(0);
  const [tried, setTried] = useState(false);
  const [f, setF] = useState({ type: "" as ContractType | "", companyId: "", studentId: "", title: "", start: "", end: "", value: "" });
  const needsStudent = f.type === "Student Agreement";

  const errors: Record<string, string>[] = [
    { type: f.type ? "" : "Choose the kind of contract" },
    { companyId: f.companyId ? "" : "Choose the company", studentId: needsStudent && !f.studentId ? "Choose the student" : "" },
    {
      title: f.title.trim().length < 3 ? "Enter a title of at least 3 characters" : "",
      start: f.start ? "" : "Enter the start date",
      end: !f.end ? "Enter the end date" : f.start && f.end <= f.start ? "The end date must be after the start date" : "",
      value: f.value && (Number.isNaN(Number(f.value)) || Number(f.value) < 0) ? "Enter an amount in pounds, for example 12000" : "",
    },
    {},
  ];
  const err = (k: string) => (tried ? errors[step][k] : "");

  const next = () => {
    setTried(true);
    if (Object.values(errors[step]).some(Boolean)) return;
    setTried(false);
    if (step < STEPS.length - 1) return setStep(step + 1);
    const id = `k${Date.now().toString(36)}`;
    const ref = `${f.type === "Framework Agreement" ? "FA" : f.type === "Project Description" ? "PD" : "SA"}-2026-${String(100 + Math.floor(Math.random() * 900))}`;
    addContract({ id, ref, title: f.title.trim(), type: f.type as ContractType, status: "Draft", companyId: f.companyId, studentId: f.studentId || undefined, start: f.start, end: f.end, returned: false, value: Number(f.value) || 0, owner: userName });
    addApproval({ id: `a${id}`, title: `${f.type}: ${f.title.trim()}`, kind: "Contract", refId: id, submittedBy: userName, submitted: TODAY, status: "Awaiting review", due: f.start });
    toast(`${ref} created and sent for approval`);
    router.push(recordHref("contracts", id));
  };
  const back = () => (step === 0 ? router.push(to("contracts")) : (setTried(false), setStep(step - 1)));

  const titles = ["What kind of contract is it?", "Who is it between?", "What are the terms?", "Check and submit"];
  return (
    <div>
      <PageHeader title="New contract" back={{ href: to("contracts"), label: "Contracts" }} />
      <Wizard steps={STEPS} current={step} title={titles[step]} onBack={back} onNext={next} nextLabel={step === 3 ? "Submit for approval" : undefined}>
        {step === 0 && <ChoiceCards name="type" legend="Contract type" options={TYPES} value={f.type} onChange={(v) => setF({ ...f, type: v })} error={err("type")} />}
        {step === 1 && (
          <>
            <SelectField id="nc-company" label="Company" required value={f.companyId} error={err("companyId")} options={[{ value: "", label: "Choose a company" }, ...companies.map((c) => ({ value: c.id, label: c.name }))]} onChange={(e) => setF({ ...f, companyId: e.target.value })} />
            <SelectField id="nc-student" label={needsStudent ? "Student" : "Student (optional)"} required={needsStudent} value={f.studentId} error={err("studentId")} options={[{ value: "", label: "No student" }, ...students.filter((s) => !f.companyId || s.companyId === f.companyId).map((s) => ({ value: s.id, label: s.name }))]} onChange={(e) => setF({ ...f, studentId: e.target.value })} />
          </>
        )}
        {step === 2 && (
          <>
            <TextField id="nc-title" label="Title" required value={f.title} error={err("title")} hint="For example: Patient flow forecasting" onChange={(e) => setF({ ...f, title: e.target.value })} />
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField id="nc-start" label="Start date" type="date" required value={f.start} error={err("start")} onChange={(e) => setF({ ...f, start: e.target.value })} />
              <TextField id="nc-end" label="End date" type="date" required value={f.end} error={err("end")} onChange={(e) => setF({ ...f, end: e.target.value })} />
            </div>
            <TextField id="nc-value" label="Value in pounds (optional)" inputMode="numeric" value={f.value} error={err("value")} onChange={(e) => setF({ ...f, value: e.target.value })} />
          </>
        )}
        {step === 3 && (
          <ReviewList rows={[
            { label: "Type", value: f.type },
            { label: "Company", value: companyName(f.companyId) },
            { label: "Student", value: studentName(f.studentId || undefined) },
            { label: "Title", value: f.title },
            { label: "Runs", value: `${ukDate(f.start)} to ${ukDate(f.end)}` },
            { label: "Value", value: gbp(Number(f.value) || 0) },
          ]} />
        )}
      </Wizard>
    </div>
  );
}
