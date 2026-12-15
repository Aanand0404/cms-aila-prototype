"use client";
import { useState } from "react";
import { UPLOAD_KINDS, uploadHistory } from "@/kit/data/cms";
import { ukDate } from "@/kit/data/sample";
import { UploadBox } from "@/kit/ui/UploadBox";
import { ListRow, RowList } from "@/kit/ui/ListRow";
import { useToast } from "@/kit/ui/Toast";
import { UploadResult, type Result } from "./UploadResult";

type Kind = (typeof UPLOAD_KINDS)[number]["kind"];

/** Bulk upload: pick what the file holds, drop it in, and see only what it changes. */
export function UploadScreen() {
  const toast = useToast();
  const [kind, setKind] = useState<Kind>("student");
  const [result, setResult] = useState<Result | null>(null);
  const chosen = UPLOAD_KINDS.find((k) => k.kind === kind)!;

  const done = (ok: number, fail: number) => {
    setResult({ ok, fail, label: chosen.singular });
    if (ok) toast.success(`${ok} ${ok === 1 ? "file" : "files"} uploaded.`);
    if (fail) toast.error(`${fail} ${fail === 1 ? "file" : "files"} could not be uploaded.`);
  };

  return (
    <main id="main" className="mx-auto max-w-[880px] px-6 py-10">
      <h1 className="font-display text-h1 text-heading">Upload</h1>
      <p className="mt-1 text-copy text-muted">Add records in bulk from a CSV or Excel file. Anything that would change an existing record goes to Approvals first.</p>

      <fieldset className="mt-8">
        <legend className="text-copy font-semibold text-heading">What does the file contain?</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {UPLOAD_KINDS.map((k) => (
            <label key={k.kind} className={`flex cursor-pointer items-center gap-3 rounded-card border px-4 py-3 text-copy has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-focus ${kind === k.kind ? "border-primary bg-tint font-semibold text-heading" : "border-line bg-surface text-body hover:bg-surface-2"}`}>
              <input type="radio" name="kind" value={k.kind} checked={kind === k.kind} onChange={() => { setKind(k.kind); setResult(null); }} className="accent-[var(--primary)]" />
              {k.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6">
        <UploadBox key={kind} accept={["csv", "xlsx"]} maxMb={10} label={`Drag ${chosen.singular} here or browse`} onComplete={done} />
      </div>
      {result && <UploadResult result={result} />}

      <section aria-labelledby="recent" className="mt-12">
        <h2 id="recent" className="mb-3 text-h3 font-semibold text-heading">Recent uploads</h2>
        <RowList label="Recent uploads">
          {uploadHistory.map((u) => (
            <ListRow
              key={u.id}
              title={u.file}
              meta={`${u.kind} · ${u.by} · ${ukDate(u.when.slice(0, 10))}`}
              status={u.created === u.rows ? "Complete" : "Partly added"}
              aside={`${u.created} of ${u.rows} rows`}
            />
          ))}
        </RowList>
      </section>
    </main>
  );
}
