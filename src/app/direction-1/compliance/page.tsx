"use client";
import { useState } from "react";
import { ShieldCheck, Upload } from "lucide-react";
import { useStore } from "@/kit/data/store";
import { complianceDocs, companyName, daysUntil, studentName, ukDate } from "@/kit/data/sample";
import { deviations } from "@/kit/data/cms";
import type { ComplianceDoc } from "@/kit/data/types";
import { Button } from "@/kit/ui/Button";
import { ListRow, RowList } from "@/kit/ui/ListRow";
import { SidePanel } from "@/kit/ui/SidePanel";
import { SelectField } from "@/kit/ui/Field";
import { UploadBox } from "@/kit/ui/UploadBox";
import { useToast } from "@/kit/ui/Toast";
import { PageHeader } from "../_d1/PageHeader";
import { Segmented } from "../_d1/Segmented";
import { Loadable } from "../_d1/Loadable";
import { recordHref } from "../_d1/href";

const subject = (d: ComplianceDoc) => (d.subjectType === "Student" ? studentName(d.subjectId) : companyName(d.subjectId));
const when = (d: ComplianceDoc) => (d.status === "Missing" ? "Not on file" : daysUntil(d.expires) < 0 ? `Expired ${ukDate(d.expires)}` : `Expires ${ukDate(d.expires)}`);

/** Compliance: gaps first. Primary action: upload a document. */
export default function CompliancePage() {
  const { success: toast } = useToast();
  const [fixed, setFixed] = useState<string[]>([]);
  const [tab, setTab] = useState<"gaps" | "all" | "deviations">("gaps");
  const [panel, setPanel] = useState(false);
  const [docId, setDocId] = useState("");
  const [tried, setTried] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const companies = useStore((s) => s.companies);
  const docs = complianceDocs.map((d) => (fixed.includes(d.id) ? { ...d, status: "Valid" as const } : d));
  const gaps = docs.filter((d) => d.status !== "Valid").sort((a, b) => (a.expires || "0").localeCompare(b.expires || "0"));
  const list = tab === "gaps" ? gaps : docs;

  const close = () => { setPanel(false); setDocId(""); setTried(false); setUploaded(false); };
  const save = () => {
    setTried(true);
    if (!docId || !uploaded) return;
    setFixed((f) => [...f, docId]);
    toast("Document saved. The gap is closed.");
    close();
  };

  return (
    <div className="mx-auto max-w-[920px]">
      <PageHeader title="Compliance" description={`${gaps.length} gaps: missing, expired or expiring within 30 days`}
        action={<Button icon={Upload} onClick={() => setPanel(true)}>Upload document</Button>} />
      <div className="mb-4">
        <Segmented label="Compliance view" value={tab} onChange={setTab} options={[
          { value: "gaps", label: "Gaps", count: gaps.length },
          { value: "all", label: "All documents", count: docs.length },
          { value: "deviations", label: "Agreed deviations", count: deviations.length },
        ]} />
      </div>
      <Loadable empty="No compliance gaps. Everything is in date." emptyIcon={ShieldCheck} isEmpty={tab === "gaps" && !gaps.length}>
        {tab === "deviations" ? (
          <RowList label="Agreed deviations">
            {deviations.map((d) => (
              <ListRow key={d.id} title={`${d.topic}: ${d.deviation}`} meta={`${companies.find((c) => c.id === d.companyId)?.name ?? ""} · ${d.instrument} · approved by ${d.approvedBy}`} aside={ukDate(d.date)} href={recordHref("companies", d.companyId)} />
            ))}
          </RowList>
        ) : (
          <RowList label={tab === "gaps" ? "Compliance gaps" : "All compliance documents"}>
            {list.map((d) => (
              <ListRow key={d.id} title={d.title} meta={`${d.kind} · ${subject(d)}`} status={d.status} aside={when(d)} href={recordHref(d.subjectType === "Student" ? "students" : "companies", d.subjectId)} />
            ))}
          </RowList>
        )}
      </Loadable>
      <SidePanel open={panel} onClose={close} title="Upload document" description="Closes a compliance gap"
        footer={<><Button onClick={save}>Save document</Button><Button variant="secondary" onClick={close}>Cancel</Button></>}>
        <div className="space-y-5">
          <SelectField id="cp-doc" label="Which document is this?" required value={docId} error={tried && !docId ? "Choose the document this file replaces" : ""}
            options={[{ value: "", label: "Choose a document" }, ...gaps.map((d) => ({ value: d.id, label: `${d.title} · ${subject(d)}` }))]} onChange={(e) => setDocId(e.target.value)} />
          <UploadBox accept={["pdf", "docx", "png", "jpg"]} maxMb={10} compact onComplete={(ok) => setUploaded(ok > 0)} />
          {tried && !uploaded && <p className="text-[12px] text-danger">Upload the file before saving</p>}
        </div>
      </SidePanel>
    </div>
  );
}
