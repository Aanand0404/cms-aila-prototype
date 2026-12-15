"use client";
import { useMemo, useState } from "react";
import { Pencil } from "lucide-react";
import { historyFor } from "@/kit/data/history";
import { complianceDocs, students, ukDate } from "@/kit/data/sample";
import { companyFacts } from "@/kit/data/cms";
import { useStore } from "@/kit/data/store";
import { Button } from "@/kit/ui/Button";
import { useToast } from "@/kit/ui/Toast";
import type { Company } from "@/kit/data/types";
import { d3Href } from "../../links";
import { saveCompany } from "../edits";
import { EditDialog } from "../EditDialog";
import { RecordLayout } from "../RecordLayout";

/** Company record. One primary action: edit details. Students and contracts are context links. */
export function CompanyRecord({ c }: { c: Company }) {
  const toast = useToast();
  const [editing, setEditing] = useState(false);
  const allContracts = useStore((s) => s.contracts);
  const contracts = useMemo(() => allContracts.filter((k) => k.companyId === c.id), [allContracts, c.id]);
  const f = companyFacts[c.id];
  const docs = complianceDocs.filter((d) => d.subjectId === c.id);
  const gap = docs.find((d) => d.status !== "Valid");
  const summary = gap
    ? `${gap.title.split(": ")[0]} is ${gap.status.toLowerCase()}${gap.expires ? ` (${ukDate(gap.expires)})` : ""}. Ask ${c.contact} for an up-to-date copy.`
    : `Nothing needs you. ${contracts.length} contracts on file and all documents are in date.`;

  return (
    <>
      <RecordLayout
        crumbs={[{ label: "Companies", href: d3Href("companies") }, { label: c.name }]}
        title={c.name}
        sub={`${c.sector}, ${c.tier} tier`}
        action={<Button icon={Pencil} onClick={() => setEditing(true)}>Edit details</Button>}
        summary={summary}
        events={historyFor(c.id)}
        facts={[
          ["Legal name", c.legalName],
          ["Main contact", c.contact],
          ["Company number", f?.companyNumber ?? "None"],
          ["Registered office", f?.registeredOffice ?? "None"],
          ["Signatory", f ? `${f.signatory}, ${f.designation}` : "None"],
          ["Compliance", c.compliance],
        ]}
        related={[
          { title: "Contracts", items: contracts.map((k) => ({ id: k.id, label: k.ref, href: d3Href("contracts", k.id), status: k.status })) },
          { title: "Students", items: students.filter((s) => s.companyId === c.id).map((s) => ({ id: s.id, label: s.name, href: d3Href("students", s.id), status: s.compliance })) },
          { title: "Documents", items: docs.map((d) => ({ id: d.id, label: d.title.split(": ")[0], href: d3Href("compliance"), status: d.status })) },
        ]}
      />
      <EditDialog
        open={editing}
        onClose={() => setEditing(false)}
        title={`Edit ${c.name}`}
        values={{ name: c.name, legalName: c.legalName, sector: c.sector, contact: c.contact }}
        fields={[
          { key: "name", label: "Trading name" },
          { key: "legalName", label: "Legal name" },
          { key: "sector", label: "Sector" },
          { key: "contact", label: "Main contact" },
        ]}
        onSave={(v) => { saveCompany(c.id, v); setEditing(false); toast.success(`Saved ${v.name}`); }}
      />
    </>
  );
}
