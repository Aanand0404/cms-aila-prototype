"use client";
import { useEffect, useRef, useState } from "react";
import { CloudUpload, FileText, CheckCircle2, XCircle, RotateCcw, X } from "lucide-react";

export type UploadItem = { id: string; name: string; size: number; status: "uploading" | "done" | "invalid" | "failed"; progress: number; error?: string };

type Props = {
  accept: string[]; // extensions, e.g. ["pdf","docx"]
  maxMb?: number;
  label?: string;
  compact?: boolean;
  onComplete?: (okCount: number, failCount: number) => void;
  /** Files used by "Try with sample files"; defaults to compliance PDFs. */
  samples?: { name: string; size: number }[];
};

const fmt = (b: number) => (b > 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);

/**
 * Drag-and-drop upload with type and size checks and simulated per-file progress (front end only).
 * SAMPLE behaviour: a file with "fail" in its name simulates a lost connection.
 */
export function UploadBox({ accept, maxMb = 20, label = "Drag files here or browse", compact = false, onComplete, samples }: Props) {
  const [items, setItems] = useState<UploadItem[]>([]);
  const [over, setOver] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const timers = useRef<ReturnType<typeof setInterval>[]>([]);
  const reported = useRef(false);

  useEffect(() => () => timers.current.forEach(clearInterval), []);

  useEffect(() => {
    if (items.length === 0 || items.some((i) => i.status === "uploading")) { reported.current = false; return; }
    if (reported.current) return;
    reported.current = true;
    onComplete?.(items.filter((i) => i.status === "done").length, items.filter((i) => i.status !== "done").length);
  }, [items, onComplete]);

  const run = (id: string, willFail: boolean) => {
    const t = setInterval(() => {
      setItems((prev) => prev.map((it) => {
        if (it.id !== id || it.status !== "uploading") return it;
        const next = it.progress + 9 + Math.random() * 14;
        if (willFail && next > 55) { clearInterval(t); return { ...it, status: "failed", progress: 55, error: "Upload failed: the connection was lost." }; }
        if (next >= 100) { clearInterval(t); return { ...it, status: "done", progress: 100 }; }
        return { ...it, progress: next };
      }));
    }, 220);
    timers.current.push(t);
  };

  const add = (files: { name: string; size: number }[]) => {
    const fresh: UploadItem[] = files.map((f) => {
      const ext = f.name.split(".").pop()?.toLowerCase() ?? "";
      const id = `${f.name}-${Date.now()}-${Math.random()}`;
      if (!accept.includes(ext)) return { id, name: f.name, size: f.size, status: "invalid", progress: 0, error: `This file type isn't allowed. Use ${accept.map((a) => a.toUpperCase()).join(", ")}.` };
      if (f.size > maxMb * 1024 * 1024) return { id, name: f.name, size: f.size, status: "invalid", progress: 0, error: `This file is ${fmt(f.size)}. The limit is ${maxMb} MB.` };
      return { id, name: f.name, size: f.size, status: "uploading", progress: 0 };
    });
    setItems((prev) => [...prev, ...fresh]);
    fresh.filter((f) => f.status === "uploading").forEach((f) => run(f.id, /fail/i.test(f.name)));
  };

  const retry = (id: string) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, status: "uploading", progress: 0, error: undefined } : it)));
    run(id, false);
  };

  const sample = () => add(samples ?? [
    { name: "Right-to-work_Priya-Shah.pdf", size: 1.2 * 1024 * 1024 },
    { name: "DBS-certificate_Tom-Reid.pdf", size: 640 * 1024 },
    { name: "Insurance_Northwind_fail.pdf", size: 2.4 * 1024 * 1024 },
    { name: "Photo_ID.heic", size: 3.1 * 1024 * 1024 },
    { name: "Signed-scan_full-contract.pdf", size: 26 * 1024 * 1024 },
  ]);

  return (
    <div className="space-y-4">
      <div
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); add(Array.from(e.dataTransfer.files)); }}
        className={`rounded-[12px] border-2 border-dashed ${over ? "border-primary bg-tint" : "border-line bg-surface"} ${compact ? "p-5" : "p-10"} text-center transition-colors`}
      >
        <CloudUpload size={compact ? 26 : 34} className="mx-auto text-primary mb-2" aria-hidden />
        <p className="font-semibold text-heading">{label}</p>
        <p className="text-[12px] text-muted mt-1">{accept.map((a) => a.toUpperCase()).join(", ")} up to {maxMb} MB each</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => input.current?.click()} className="h-[42px] px-4 rounded-[6px] border border-line bg-surface font-semibold text-heading hover:bg-surface-2">Browse files</button>
          <button type="button" onClick={sample} className="h-[42px] px-4 rounded-[6px] text-primary font-semibold hover:bg-tint">Try with sample files</button>
        </div>
        <input ref={input} type="file" multiple hidden accept={accept.map((a) => `.${a}`).join(",")} onChange={(e) => { add(Array.from(e.target.files ?? [])); e.target.value = ""; }} />
      </div>

      {items.length > 0 && (
        <ul className="card divide-y divide-line" aria-label="Files">
          {items.map((it) => (
            <li key={it.id} className="flex items-center gap-3 px-4 py-3">
              <FileText size={20} className="text-muted shrink-0" aria-hidden />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="truncate font-semibold text-heading text-[14px]">{it.name}</p>
                  <span className="text-[12px] text-muted shrink-0">{fmt(it.size)}</span>
                </div>
                {it.status === "uploading" && (
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="h-1.5 flex-1 rounded-full bg-surface-2 overflow-hidden" role="progressbar" aria-valuenow={Math.round(it.progress)} aria-valuemin={0} aria-valuemax={100} aria-label={`Uploading ${it.name}`}>
                      <div className="h-full bg-primary transition-all" style={{ width: `${it.progress}%` }} />
                    </div>
                    <span className="text-[12px] text-muted w-9 text-right">{Math.round(it.progress)}%</span>
                  </div>
                )}
                {it.status === "done" && <p className="text-[12px] text-primary mt-0.5">Uploaded</p>}
                {(it.status === "invalid" || it.status === "failed") && <p className="text-[12px] text-danger mt-0.5">{it.error}</p>}
              </div>
              {it.status === "done" && <CheckCircle2 size={20} className="text-primary" aria-label="Uploaded" />}
              {it.status === "failed" && (
                <button onClick={() => retry(it.id)} className="inline-flex items-center gap-1 text-[13px] font-semibold text-primary hover:underline"><RotateCcw size={14} aria-hidden />Retry</button>
              )}
              {it.status === "invalid" && <XCircle size={20} className="text-danger" aria-label="Not accepted" />}
              {it.status !== "uploading" && (
                <button onClick={() => setItems((p) => p.filter((x) => x.id !== it.id))} aria-label={`Remove ${it.name}`} title="Remove" className="text-muted hover:text-heading"><X size={16} /></button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
