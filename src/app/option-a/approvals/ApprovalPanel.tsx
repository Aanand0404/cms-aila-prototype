"use client";
import { useEffect, useRef, useState } from "react";
import { FileCheck2, Lock, X } from "lucide-react";
import type { Approval } from "@/kit/data/types";
import type { approvalDetail } from "@/kit/data/cms";
import { companyName, ukDate } from "@/kit/data/sample";
import { Button } from "@/kit/ui/Button";
import { useFocusTrap } from "../_assistant/useFocusTrap";
import { ChangeText } from "./ChangeText";
import type { ApprovalSummary } from "./summary";

export const SLIDE_MS = 280;

type Props = {
  a: Approval;
  s: ApprovalSummary;
  d: (typeof approvalDetail)[string] | undefined;
  canAct: boolean;
  /** False while the confirmation dialog is open, so only one focus trap listens. */
  trapActive: boolean;
  onClose: () => void;
  onAct: (kind: "approve" | "return") => void;
};

/** Right-hand slide-over in the Ask AILA style: details plus the decision. */
export function ApprovalPanel({ a, s, d, canAct, trapActive, onClose, onAct }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => { setShown(true); closeBtn.current?.focus(); });
    return () => cancelAnimationFrame(id);
  }, []);

  const close = () => { setShown(false); setTimeout(onClose, SLIDE_MS); };
  useFocusTrap(panel, trapActive, close);

  const facts: [string, string][] = [
    ["Topic", d?.topic ?? "None"],
    ["Standard position", d?.standard ?? "None"],
    ["Proposed", d?.proposed ?? "None"],
    ["Company", d ? companyName(d.companyId) : "None"],
    ["Reference", d?.instrument ?? "None"],
    ["Clause", d ? `${d.clause} clause` : "None"],
    ["Submitted by", a.submittedBy],
    ["Submitted", ukDate(a.submitted)],
  ];

  return (
    <div className="fixed inset-0 z-50">
      <div aria-hidden onClick={close}
        className={`absolute inset-0 bg-forest/25 backdrop-blur-[6px] transition-opacity duration-[280ms] motion-reduce:transition-none ${shown ? "opacity-100" : "opacity-0"}`} />
      <div ref={panel} role="dialog" aria-modal="true" aria-labelledby="approval-panel-title"
        className={`absolute inset-y-0 right-0 flex w-full flex-col border-l border-line bg-[color-mix(in_srgb,var(--surface)_55%,var(--bg))] shadow-2xl transition-transform duration-[280ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none sm:w-[490px] ${shown ? "translate-x-0" : "translate-x-full"}`}>
        <header className="flex items-center gap-4 border-b border-line px-6 py-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-tint text-primary" aria-hidden>
            <FileCheck2 size={18} strokeWidth={1.75} />
          </span>
          <h2 id="approval-panel-title" className="flex-1 text-[22px] font-normal leading-tight text-heading" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>{s.title}</h2>
          <button ref={closeBtn} type="button" onClick={close} aria-label="Close details" title="Close (Esc)"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-heading hover:bg-tint">
            <X size={20} strokeWidth={1.75} aria-hidden />
          </button>
        </header>

        <div className="border-b border-line bg-tint/50 px-6 py-4 text-[15px] text-body">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">Change</p>
          <p className="mt-1"><ChangeText s={s} /></p>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
          <dl className="divide-y divide-line">
            {facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[130px_1fr] gap-4 py-3 text-[14px]">
                <dt className="text-muted">{k}</dt>
                <dd className={k === "Proposed" ? "font-semibold text-heading" : "text-heading"}>{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <footer className="border-t border-line px-6 py-4">
          {canAct ? (
            <div className="flex items-center justify-end gap-2">
              <Button variant="ghost" onClick={() => onAct("return")}>Return</Button>
              <Button onClick={() => onAct("approve")}>Approve</Button>
            </div>
          ) : (
            <p className="flex items-center gap-2 text-[14px] text-muted"><Lock size={15} aria-hidden /> Waiting on Platform Super Admin</p>
          )}
        </footer>
      </div>
    </div>
  );
}
