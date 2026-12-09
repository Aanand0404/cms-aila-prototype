"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Building2, FileText, GraduationCap, Download } from "lucide-react";
import { UPLOAD_KINDS, uploadHistory, type UploadKind } from "@/kit/data/cms";
import { Button } from "@/kit/ui/Button";
import { UploadBox } from "@/kit/ui/UploadBox";
import { useToast } from "@/kit/ui/Toast";
import { PageHeader } from "../_components/PageHeader";
import { Card, SampleTag } from "../_components/ui";
import { A } from "../_components/nav";

const ICONS = { framework: Building2, project: FileText, student: GraduationCap };
const when = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)} ${iso.slice(11, 16)} UTC`;

export default function BulkUpload() {
  const type = useSearchParams().get("type") as UploadKind | null;
  const kind = UPLOAD_KINDS.find((k) => k.kind === type);
  const toast = useToast();
  if (kind) return (
    <>
      <Link href={`${A}/bulk-upload`} className="inline-flex items-center gap-1.5 text-[13px] text-muted hover:text-primary mb-2"><ArrowLeft size={15} aria-hidden />Back to upload history</Link>
      <PageHeader title={`Bulk upload ${kind.singular}`} badge={<SampleTag />} crumbs={[{ label: "Bulk Upload", href: `${A}/bulk-upload` }, { label: kind.label }]}
        subtitle="A preview check validates every row. Nothing is created until they all pass."
        more={<Button variant="secondary" icon={Download} onClick={() => toast.success("CSV template downloaded (sample).")}>Download CSV template</Button>} />
      <Card><div className="pt-4"><UploadBox accept={[".csv", ".xlsx"]} label="Drag and drop your CSV or Excel file here, or choose a file" onComplete={() => toast.success("Preview check passed for every row (sample). Nothing was created.")} /></div></Card>
    </>
  );
  return (
    <>
      <PageHeader title="Bulk Upload" badge={<SampleTag />} subtitle="Create many framework agreements, project descriptions or student agreements from one file." />
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {UPLOAD_KINDS.map((k) => { const Icon = ICONS[k.kind]; return (
          <Link key={k.kind} href={`${A}/bulk-upload?type=${k.kind}`} className="rounded-[12px] border border-line bg-surface p-5 hover:border-primary hover:bg-tint">
            <Icon size={22} className="text-primary mb-3" aria-hidden /><p className="font-bold text-[16px]">{k.label}</p><p className="text-[13px] text-muted mt-1">Upload a CSV or Excel file of {k.singular}.</p>
          </Link>); })}
      </div>
      <Card title="Upload history">
        {uploadHistory.length === 0 ? <p className="text-[14px] text-muted">No bulk uploads yet. Start one above.</p> : (
          <table className="w-full text-[13px]"><thead><tr className="text-left text-muted">{["File", "Type", "Rows", "Created", "By", "When"].map((h) => <th key={h} className="py-2 font-semibold">{h}</th>)}</tr></thead>
            <tbody>{uploadHistory.map((u) => <tr key={u.id} className="border-t border-line"><td className="py-2.5 font-semibold">{u.file}</td><td>{u.kind}</td><td>{u.rows}</td><td>{u.created}</td><td>{u.by}</td><td>{when(u.when)}</td></tr>)}</tbody></table>
        )}
      </Card>
    </>
  );
}
