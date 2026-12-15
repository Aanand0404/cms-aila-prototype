"use client";
import { useState } from "react";
import { Download, FileCheck2 } from "lucide-react";
import { UPLOAD_KINDS, uploadHistory, type UploadKind } from "@/kit/data/cms";
import { ukDate } from "@/kit/data/sample";
import { useRole } from "@/kit/role/RoleContext";
import { Button } from "@/kit/ui/Button";
import { ListRow, RowList } from "@/kit/ui/ListRow";
import { UploadBox } from "@/kit/ui/UploadBox";
import { useToast } from "@/kit/ui/Toast";
import { PageHeader, SectionTitle } from "../_d1/PageHeader";
import { ChoiceCards } from "../_d1/Wizard";

/** Upload and import: choose what, drop the file, check, import. Import is the one primary action. */
export default function UploadPage() {
  const { success: toast } = useToast();
  const { userName } = useRole();
  const [kind, setKind] = useState<UploadKind | "">("");
  const [ready, setReady] = useState(false);
  const [tried, setTried] = useState(false);
  const [history, setHistory] = useState(uploadHistory);
  const [boxKey, setBoxKey] = useState(0);
  const label = UPLOAD_KINDS.find((k) => k.kind === kind);

  const run = () => {
    setTried(true);
    if (!kind || !ready) return;
    setHistory((h) => [{ id: `bu${Date.now()}`, kind: label!.label, file: `import-${kind}.csv`, rows: 15, created: 14, by: userName, when: new Date().toISOString() }, ...h]);
    toast(`14 ${label!.singular} imported. Row 9 was skipped: email missing.`);
    setKind(""); setReady(false); setTried(false); setBoxKey((k) => k + 1);
  };

  return (
    <div className="mx-auto max-w-[760px]">
      <PageHeader title="Upload and import" description="Create many records at once from a spreadsheet" />
      <div className="card space-y-7 p-6 sm:p-8">
        <ChoiceCards name="kind" legend="1. What are you importing?" value={kind} onChange={setKind} error={tried && !kind ? "Choose what you are importing" : ""}
          options={UPLOAD_KINDS.map((k) => ({ value: k.kind, label: k.label, hint: `One row per ${k.singular.replace(/s$/, "")}` }))} />
        <div>
          <p className="mb-3 text-[13px] font-semibold text-heading">2. Add the spreadsheet</p>
          <UploadBox key={boxKey} accept={["csv", "xlsx"]} maxMb={5} onComplete={(ok) => setReady(ok > 0)} />
          {tried && !ready && <p className="mt-2 text-[12px] text-danger">Add a CSV or XLSX file first</p>}
          <a href="#template" onClick={(e) => { e.preventDefault(); toast("Template downloaded"); }} className="mt-3 inline-flex items-center gap-1.5 text-copy text-primary hover:underline">
            <Download size={14} aria-hidden /> Download the template
          </a>
        </div>
        {ready && (
          <div className="rounded-card border border-line bg-tint p-4" role="status">
            <p className="flex items-center gap-2 text-copy font-semibold text-heading"><FileCheck2 size={16} aria-hidden /> 15 rows found: 14 ready, 1 needs attention</p>
            <p className="mt-1 text-copy text-body">Row 9 has no email address. It will be skipped; you can add it later.</p>
          </div>
        )}
        <div className="border-t border-line pt-6">
          <Button onClick={run}>{ready ? "Import 14 rows" : "Import"}</Button>
        </div>
      </div>
      <section className="mt-10">
        <SectionTitle>Recent imports</SectionTitle>
        <RowList label="Recent imports">
          {history.map((h) => <ListRow key={h.id} title={h.file} meta={`${h.kind} · ${h.created} of ${h.rows} rows created · ${h.by}`} aside={ukDate(h.when)} />)}
        </RowList>
      </section>
    </div>
  );
}
