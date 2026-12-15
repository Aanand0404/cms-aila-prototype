"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { UPLOAD_KINDS, uploadHistory } from "@/kit/data/cms";
import { ukDate } from "@/kit/data/sample";
import { UploadBox } from "@/kit/ui/UploadBox";
import { useToast } from "@/kit/ui/Toast";
import { PageHead } from "../shell/PageHead";
import { InlineAction } from "../ui/InlineAction";

const SHEET_SAMPLES = [
  { name: "placements-spring-2027.csv", size: 48 * 1024 },
  { name: "projects-term2.xlsx", size: 210 * 1024 },
  { name: "agreements_fail.xlsx", size: 1.4 * 1024 * 1024 },
  { name: "contract-scan.pdf", size: 2.1 * 1024 * 1024 },
];

const KINDS = [
  ...UPLOAD_KINDS.map((k) => ({ id: k.kind as string, label: k.label, hint: `Import ${k.singular} from a spreadsheet`, accept: ["csv", "xlsx"] })),
  { id: "compliance", label: "Compliance document", hint: "Add a certificate or policy as a PDF", accept: ["pdf"] },
];

/** Upload: choose what you are adding, then drop the file. The upload box shows progress and errors per file. */
export function UploadScreen() {
  const toast = useToast();
  const initial = useSearchParams().get("kind");
  const [kind, setKind] = useState(KINDS.some((k) => k.id === initial) ? (initial as string) : KINDS[0].id);
  const current = KINDS.find((k) => k.id === kind) ?? KINDS[0];

  return (
    <div className="mx-auto max-w-[880px]">
      <PageHead title="Upload" sub="Import agreements in bulk, or add one compliance document." />

      <fieldset className="mb-6">
        <legend className="mb-3 text-h3 text-heading">What are you uploading?</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {KINDS.map((k) => (
            <label key={k.id} className={`flex cursor-pointer gap-3 rounded-card border p-4 ${kind === k.id ? "border-primary bg-tint" : "border-line bg-surface hover:border-primary/50"}`}>
              <input type="radio" name="d3-kind" value={k.id} checked={kind === k.id} onChange={() => setKind(k.id)} className="mt-1 accent-[var(--color-primary)]" />
              <span>
                <span className="block text-copy font-semibold text-heading">{k.label}</span>
                <span className="block text-meta text-muted">{k.hint}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <UploadBox
        key={kind}
        accept={current.accept}
        maxMb={10}
        samples={current.accept.includes("csv") ? SHEET_SAMPLES : undefined}
        label={`Drag your ${current.accept.join(" or ").toUpperCase()} file here or browse`}
        onComplete={(ok, fail) => (fail ? toast.error(`${fail} file${fail === 1 ? "" : "s"} could not be uploaded`) : toast.success(`${ok} file${ok === 1 ? "" : "s"} uploaded. AILA will check ${ok === 1 ? "it" : "them"} and tell you about any problems in tomorrow's briefing.`))}
      />
      {current.id !== "compliance" && (
        <p className="mt-3 text-copy text-muted">
          Not sure of the columns? <InlineAction onClick={() => toast.success(`Template for ${current.label} downloaded`)}>Download the template</InlineAction>
        </p>
      )}

      <section aria-labelledby="d3-recent" className="mt-12">
        <h2 id="d3-recent" className="mb-3 text-h3 text-heading">Recent uploads</h2>
        <ul className="card divide-y divide-line">
          {uploadHistory.map((u) => (
            <li key={u.id} className="flex flex-col gap-1 px-5 py-4 text-copy sm:flex-row sm:items-center sm:justify-between">
              <span><span className="font-semibold text-heading">{u.file}</span> <span className="text-muted">{u.kind}</span></span>
              <span className="text-meta text-muted">{u.created} of {u.rows} rows created, {u.by}, {ukDate(u.when.slice(0, 10))}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
