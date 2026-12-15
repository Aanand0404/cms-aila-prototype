import { CheckCircle2, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { BASE } from "../../_lib/queue";

export type Result = { ok: number; fail: number; label: string };

/** What happens next after an upload, in one short block (front end simulation, nothing is stored). */
export function UploadResult({ result }: { result: Result }) {
  const { ok, fail, label } = result;
  return (
    <section aria-live="polite" aria-label="Upload result" className="mt-6 rounded-panel border border-line bg-surface px-6 py-5">
      {ok > 0 && (
        <p className="flex items-start gap-3 text-copy text-body">
          <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-primary" aria-hidden />
          <span>
            {ok} {ok === 1 ? "file" : "files"} of {label} uploaded. AILA checks each row: new records appear in the lists, and any change to an existing record waits in <Link href={`${BASE}/approvals/`} className="text-primary underline underline-offset-2">Approvals</Link>.
          </span>
        </p>
      )}
      {fail > 0 && (
        <p className={`flex items-start gap-3 text-copy text-body ${ok ? "mt-3" : ""}`}>
          <AlertTriangle size={18} className="mt-0.5 shrink-0 text-warning" aria-hidden />
          <span>{fail} {fail === 1 ? "file was" : "files were"} not uploaded. Check the reason next to each file above, then try again.</span>
        </p>
      )}
    </section>
  );
}
