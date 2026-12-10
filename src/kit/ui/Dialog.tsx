"use client";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { Button } from "./Button";

export function Dialog({ open, onClose, title, children, footer, wide = false }: {
  open: boolean; onClose: () => void; title: string; children: React.ReactNode; footer?: React.ReactNode; wide?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const node = ref.current;
    const focusables = () => Array.from(node?.querySelectorAll<HTMLElement>("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])") ?? []).filter((el) => !el.hasAttribute("disabled"));
    (focusables()[1] ?? focusables()[0])?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const f = focusables();
        if (f.length === 0) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); prev?.focus(); };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-forest/45" onClick={onClose} aria-hidden />
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby="dialog-title" className={`relative w-full rounded-[12px] bg-surface ${wide ? "max-w-[640px]" : "max-w-[460px]"} p-7 max-h-[90vh] overflow-y-auto`}>
        <div className="flex items-start justify-between gap-4 mb-4">
          <h2 id="dialog-title" className="text-[20px] font-bold">{title}</h2>
          <button onClick={onClose} aria-label="Close" title="Close" className="inline-flex w-8 h-8 items-center justify-center rounded-[6px] text-heading hover:bg-surface-2"><X size={20} aria-hidden /></button>
        </div>
        <div className="text-[14px] text-body">{children}</div>
        {footer && <div className="mt-6 flex justify-end gap-3">{footer}</div>}
      </div>
    </div>
  );
}

/** Confirmation before an irreversible action. Optional reason field (min length) for Return/Reject. */
export function ConfirmDialog({ open, onClose, onConfirm, title, body, confirmLabel, danger = false, reasonLabel, reasonMin = 10 }: {
  open: boolean; onClose: () => void; onConfirm: (reason?: string) => void; title: string; body: React.ReactNode;
  confirmLabel: string; danger?: boolean; reasonLabel?: string; reasonMin?: number;
}) {
  const [reason, setReason] = useState("");
  const [touched, setTouched] = useState(false);
  const tooShort = !!reasonLabel && reason.trim().length < reasonMin;
  const close = () => { setReason(""); setTouched(false); onClose(); };
  return (
    <Dialog
      open={open}
      onClose={close}
      title={title}
      footer={
        <>
          <Button variant="secondary" onClick={close}>Cancel</Button>
          <Button
            variant={danger ? "danger" : "primary"}
            onClick={() => { setTouched(true); if (tooShort) return; onConfirm(reasonLabel ? reason.trim() : undefined); close(); }}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div>{body}</div>
        {reasonLabel && (
          <div>
            <label htmlFor="confirm-reason" className="block text-[13px] font-semibold text-heading mb-1">{reasonLabel} <span className="text-danger">*</span></label>
            <textarea
              id="confirm-reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={3}
              aria-invalid={touched && tooShort}
              className="w-full rounded-[6px] border border-line bg-surface px-3 py-2 text-[14px] text-heading"
            />
            {touched && tooShort ? (
              <p className="mt-1 text-[13px] text-danger">At least {reasonMin} characters.</p>
            ) : (
              <p className="mt-1 text-[13px] text-muted">Shown to the submitter.</p>
            )}
          </div>
        )}
      </div>
    </Dialog>
  );
}
