"use client";
import { useStore } from "@/kit/data/store";
import { companyName, students } from "@/kit/data/sample";
import { SimpleContractForm } from "../SimpleContractForm";

export default function ProjectForm() {
  const frameworks = useStore((s) => s.contracts).filter((c) => c.type === "Framework Agreement" && c.status !== "Withdrawn");
  return (
    <SimpleContractForm title="Project Description" crumb="Project Description" tab="projects"
      fields={[
        { key: "title", label: "Project title", required: true },
        { key: "framework", label: "Framework agreement", required: true, options: frameworks.map((f) => ({ value: f.id, label: `${f.ref} (${companyName(f.companyId)})` })) },
        { key: "student", label: "Student", options: students.map((s) => ({ value: s.id, label: s.name })) },
        { key: "start", label: "Start date", type: "date" },
        { key: "end", label: "End date", type: "date" },
      ]} />
  );
}
