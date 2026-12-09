"use client";
import { createContext, useCallback, useContext, useState } from "react";
import { CheckCircle2, AlertCircle, X } from "lucide-react";

type Toast = { id: number; kind: "success" | "error"; message: string };
const ToastCtx = createContext<{ success: (m: string) => void; error: (m: string) => void } | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const dismiss = (id: number) => setToasts((t) => t.filter((x) => x.id !== id));
  const push = useCallback((kind: Toast["kind"], message: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, kind, message }]);
    if (kind === "success") setTimeout(() => dismiss(id), 4000);
  }, []);
  const success = useCallback((m: string) => push("success", m), [push]);
  const error = useCallback((m: string) => push("error", m), [push]);

  return (
    <ToastCtx.Provider value={{ success, error }}>
      {children}
      <div aria-live="polite" className="fixed bottom-5 right-5 z-[60] flex flex-col gap-2">
        {toasts.map((t) => (
          <div key={t.id} role="status" className="toast-in card flex items-start gap-3 px-4 py-3 min-w-[280px] max-w-[400px]">
            {t.kind === "success" ? <CheckCircle2 size={20} className="text-primary shrink-0" aria-hidden /> : <AlertCircle size={20} className="text-danger shrink-0" aria-hidden />}
            <p className="flex-1 text-[14px] text-heading">{t.message}</p>
            <button onClick={() => dismiss(t.id)} aria-label="Dismiss" title="Dismiss" className="text-muted hover:text-heading"><X size={16} /></button>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastCtx);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}
