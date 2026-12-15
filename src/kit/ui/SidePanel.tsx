"use client";
import { useCallback, useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useFocusTrap } from "../assistant/useFocusTrap";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  /** One short line under the title. */
  description?: string;
  children: React.ReactNode;
  /** Footer: one primary button and, at most, one quiet secondary. */
  footer?: React.ReactNode;
};

/**
 * Right side panel for editing or details on demand. Modal: traps focus, closes on Esc or the
 * backdrop, and returns focus to whatever opened it. Same motion as the Ask AILA slide-over.
 */
export function SidePanel({ open, onClose, title, description, children, footer }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const close = useCallback(() => onClose(), [onClose]);
  useFocusTrap(panel, open, close);

  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement as HTMLElement | null;
    const first = panel.current?.querySelector<HTMLElement>("input, select, textarea, button");
    first?.focus();
    return () => opener.current?.focus();
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-40">
      <div className="absolute inset-0 bg-[var(--scrim)]" onClick={close} aria-hidden />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="side-panel-title"
        className="animate-panel-in absolute inset-y-0 right-0 flex w-full max-w-panel flex-col bg-bg shadow-raised"
      >
        <div className="flex items-start gap-4 border-b border-line px-6 py-5">
          <div className="min-w-0 flex-1">
            <h2 id="side-panel-title" className="text-h2">{title}</h2>
            {description && <p className="mt-1 text-copy text-muted">{description}</p>}
          </div>
          <button type="button" onClick={close} aria-label="Close panel" title="Close (Esc)" className="rounded-md p-1.5 text-muted hover:bg-surface-2 hover:text-heading">
            <X size={20} aria-hidden />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-6">{children}</div>
        {footer && <div className="flex items-center justify-end gap-3 border-t border-line px-6 py-4">{footer}</div>}
      </div>
    </div>
  );
}
