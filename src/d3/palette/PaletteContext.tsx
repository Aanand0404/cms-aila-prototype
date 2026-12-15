"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

type Ctx = { open: boolean; show: () => void; hide: () => void };
const PaletteCtx = createContext<Ctx | null>(null);

/** Owns the palette's open state and the global Ctrl+K / Cmd+K shortcut. Focus returns to the opener on close. */
export function PaletteProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLElement | null>(null);

  const show = useCallback(() => {
    opener.current = document.activeElement as HTMLElement | null;
    setOpen(true);
  }, []);
  const hide = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => opener.current?.focus?.());
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) hide();
        else show();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, show, hide]);

  return <PaletteCtx.Provider value={{ open, show, hide }}>{children}</PaletteCtx.Provider>;
}

export function usePalette() {
  const ctx = useContext(PaletteCtx);
  if (!ctx) throw new Error("usePalette must be used inside PaletteProvider");
  return ctx;
}
