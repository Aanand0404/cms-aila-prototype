"use client";
import { useSearchParams } from "next/navigation";
import { Upload } from "lucide-react";
import { companyName } from "@/kit/data/sample";
import { ButtonLink } from "@/kit/ui/Button";
import { EmptyState } from "@/kit/ui/States";
import { Status } from "@/kit/ui/Status";
import type { Student } from "@/kit/data/types";
import { d3Href } from "../../links";
import { useStudents } from "../edits";
import { ListScreen } from "../ListScreen";
import { StudentRecord } from "./StudentRecord";

function StudentList() {
  const rows = useStudents();
  return (
    <ListScreen<Student>
      title="Students"
      sub={`${rows.length} students on placements this year`}
      action={<ButtonLink href={d3Href("upload")} icon={Upload} variant="secondary">Import students</ButtonLink>}
      filters={[
        { id: "all", label: "All", test: () => true },
        { id: "attention", label: "Compliance gaps", test: (s) => s.compliance !== "Compliant" },
        { id: "pending", label: "Not started", test: (s) => s.status === "Pending" },
      ]}
      rows={rows}
      hrefFor={(s) => d3Href("students", s.id)}
      emptyMessage="No students match this view."
      columns={[
        { key: "name", header: "Student", render: (s) => <span className="font-semibold text-heading">{s.name}</span> },
        { key: "company", header: "Company", render: (s) => companyName(s.companyId), hideOnPhone: true },
        { key: "status", header: "Placement", render: (s) => <Status status={s.status} />, hideOnPhone: true },
        { key: "compliance", header: "Compliance", render: (s) => <Status status={s.compliance} /> },
      ]}
    />
  );
}

/** /direction-3/students/ lists students; ?id= opens one student's record. */
export function StudentsScreen() {
  const id = useSearchParams().get("id");
  const student = useStudents().find((s) => s.id === id);
  if (!id) return <StudentList />;
  if (!student) return <div className="mx-auto max-w-read"><EmptyState message="We could not find that student." actionLabel="See all students" href={d3Href("students")} /></div>;
  return <StudentRecord s={student} />;
}
