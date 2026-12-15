"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Download } from "lucide-react";
import { UPLOAD_KINDS, uploadHistory, type UploadKind } from "@/kit/data/cms";
import { MoreMenu } from "@/kit/ui/MoreMenu";
import { UploadBox } from "@/kit/ui/UploadBox";
import { useToast } from "@/kit/ui/Toast";
import { PageHeader } from "../_components/PageHeader";
import { Card, SampleTag } from "../_components/ui";
import { A } from "../_components/nav";

const when = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)} ${iso.slice(11, 16)} UTC`;

export default function BulkUpload() {
  const type = useSearchParams().get("type") as UploadKind | null;
  const kind = UPLOAD_KINDS.find((k) => k.kind === type);
  const toast = useToast();
  if (kind) return (
    <>
      <Link href={`${A}/bulk-upload`} className="inline-flex items-center gap-1.5 text-[13px] text-muted hover:text-primary mb-2">Back to Bulk Upload</Link>
      <PageHeader title={`Bulk upload ${kind.singular}`} badge={<SampleTag />} crumbs={[{ label: "Bulk Upload", href: `${A}/bulk-upload` }, { label: kind.label }]}
        more={<MoreMenu items={[{ label: "Download CSV template", icon: Download, onSelect: () => toast.success("CSV template downloaded (sample).") }]} />} />
      <Card><div className="pt-4"><UploadBox accept={[".csv", ".xlsx"]} label="Choose a CSV or Excel file" onComplete={() => toast.success("Preview passed (sample).")} /></div></Card>
    </>
  );
  return (
    <>
      <PageHeader title="Bulk Upload" badge={<SampleTag />} />
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {UPLOAD_KINDS.map((k) => { return (
          <Link key={k.kind} href={`${A}/bulk-upload?type=${k.kind}`} className="rounded-[12px] bg-surface-2 p-5 hover:bg-tint">
            <h2 className="font-bold text-[16px] text-heading">{k.label}</h2>
          </Link>); })}
      </div>
      <Card title="Upload history">
        {uploadHistory.length === 0 ? <p className="text-[14px] text-muted">None yet.</p> : (
          <table className="w-full text-[13px]"><thead><tr className="text-left text-muted">{["File", "Type", "Rows", "Created", "By", "When"].map((h) => <th key={h} className="py-2 font-semibold">{h}</th>)}</tr></thead>
            <tbody>{uploadHistory.map((u) => <tr key={u.id} className="border-t border-line"><td className="py-2.5 font-semibold">{u.file}</td><td>{u.kind}</td><td>{u.rows}</td><td>{u.created}</td><td>{u.by}</td><td>{when(u.when)}</td></tr>)}</tbody></table>
        )}
      </Card>
    </>
  );
}
