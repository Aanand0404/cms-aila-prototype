"use client";
import { useState } from "react";
import Link from "next/link";
import { Pencil } from "lucide-react";
import { historyFor } from "@/kit/data/history";
import { complianceDocs, companyName, ukDate } from "@/kit/data/sample";
import { placementsFor, studentFacts } from "@/kit/data/cms";
import { Button } from "@/kit/ui/Button";
import { useToast } from "@/kit/ui/Toast";
import type { Student } from "@/kit/data/types";
import { d3Href } from "../../links";
import { saveStudent } from "../edits";
import { EditDialog } from "../EditDialog";
import { RecordLayout } from "../RecordLayout";

const STATUSES = ["Active", "Pending", "Completed", "Withdrawn"];

function summaryFor(s: Student) {
  const gaps = complianceDocs.filter((d) => d.subjectId === s.id && d.status !== "Valid");
  if (gaps.length) {
    const d = gaps[0];
    return d.status === "Missing" ? `${d.title.split(": ")[0]} is missing. Request it before the placement continues.` : `${d.title.split(": ")[0]} ${d.status === "Expired" ? "expired" : "expires"} on ${ukDate(d.expires)}. Ask ${s.name.split(" ")[0]} for a renewal.`;
  }
  return `Nothing needs you. ${s.name.split(" ")[0]} is ${s.status.toLowerCase()} at ${companyName(s.companyId)} and all documents are in date.`;
}

/** Student record. One primary action: edit details (the "find and update a record" task). */
export function StudentRecord({ s }: { s: Student }) {
  const toast = useToast();
  const [editing, setEditing] = useState(false);
  const facts = studentFacts(s);
  const docs = complianceDocs.filter((d) => d.subjectId === s.id);

  return (
    <>
      <RecordLayout
        crumbs={[{ label: "Students", href: d3Href("students") }, { label: s.name }]}
        title={s.name}
        sub={<>{s.degree} at <Link href={d3Href("companies", s.companyId)} className="text-primary underline underline-offset-4">{companyName(s.companyId)}</Link></>}
        action={<Button icon={Pencil} onClick={() => setEditing(true)}>Edit details</Button>}
        summary={summaryFor(s)}
        events={historyFor(s.id)}
        facts={[
          ["Email", s.email],
          ["Phone", facts.phone],
          ["Student ID", facts.studentId],
          ["Placement", s.status],
          ["Start date", ukDate(s.startDate)],
          ["Compliance", s.compliance],
        ]}
        related={[
          { title: "Contracts", items: placementsFor(s).map((k) => ({ id: k.id, label: k.ref, href: d3Href("contracts", k.id), status: k.status })) },
          { title: "Documents", items: docs.map((d) => ({ id: d.id, label: d.title.split(": ")[0], href: d3Href("compliance"), status: d.status })) },
        ]}
      />
      <EditDialog
        open={editing}
        onClose={() => setEditing(false)}
        title={`Edit ${s.name}`}
        values={{ name: s.name, email: s.email, degree: s.degree, status: s.status }}
        fields={[
          { key: "name", label: "Full name" },
          { key: "email", label: "Email", type: "email" },
          { key: "degree", label: "Degree" },
          { key: "status", label: "Placement status", options: STATUSES },
        ]}
        onSave={(v) => {
          saveStudent(s.id, { ...v, status: v.status as Student["status"] });
          setEditing(false);
          toast.success(`Saved ${v.name}`);
        }}
      />
    </>
  );
}
