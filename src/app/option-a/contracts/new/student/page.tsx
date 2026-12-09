"use client";
import { useStore } from "@/kit/data/store";
import { students } from "@/kit/data/sample";
import { SimpleContractForm } from "../SimpleContractForm";

export default function StudentAgreementForm() {
  const projects = useStore((s) => s.contracts).filter((c) => c.type === "Project Description");
  return (
    <SimpleContractForm title="Student Agreement" subtitle="The placement and confidentiality undertaking, linked to a Project Description." crumb="Student Agreement" tab="students"
      fields={[
        { key: "student", label: "Student", required: true, options: students.map((s) => ({ value: s.id, label: s.name })) },
        { key: "project", label: "Project Description", required: true, options: projects.map((p) => ({ value: p.id, label: `${p.title} (${p.ref})` })) },
        { key: "type", label: "Type", options: [{ value: "IXN", label: "IXN (non-employment)" }, { value: "IXN Pro", label: "IXN Pro (internship)" }] },
      ]} />
  );
}
