"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { DirectionShell } from "@/kit/shell/DirectionShell";
import { GlobalSearch } from "@/kit/shell/GlobalSearch";
import { PrototypeMenu } from "@/kit/shell/PrototypeMenu";
import { AskAilaButton } from "@/kit/assistant/AskAilaButton";
import { IconButton } from "@/kit/ui/Button";
import { Sidebar } from "./Sidebar";
import { BASE } from "./href";

/** Phone navigation: the same sidebar in a modal drawer. Esc or the backdrop closes it. */
function Drawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    ref.current?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-40 lg:hidden">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} aria-hidden />
      <div ref={ref} role="dialog" aria-modal="true" aria-label="Navigation" className="absolute inset-y-0 left-0 w-[272px] shadow-raised">
        <Sidebar onNavigate={onClose} />
        <button type="button" onClick={onClose} aria-label="Close navigation" className="absolute right-3 top-4 rounded-ctl p-1.5 text-white/80 hover:text-white">
          <X size={18} aria-hidden />
        </button>
      </div>
    </div>
  );
}

function AppFrame({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-bg lg:pl-[248px]">
      <aside className="hidden lg:block fixed inset-y-0 left-0 w-[248px]"><Sidebar /></aside>
      <Drawer open={open} onClose={() => setOpen(false)} />
      <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line bg-surface/95 px-4 backdrop-blur lg:px-8">
        <IconButton icon={Menu} label="Open navigation" className="lg:hidden" onClick={() => setOpen(true)} />
        <div className="min-w-0 flex-1 max-w-[520px]"><GlobalSearch base={BASE} /></div>
        <div className="ml-auto flex items-center gap-2">
          <AskAilaButton />
          <PrototypeMenu />
        </div>
      </header>
      <main id="main" tabIndex={-1} className="px-4 py-8 sm:px-6 lg:px-10 lg:py-10 outline-none">{children}</main>
    </div>
  );
}

/** Direction 1 frame: sidebar + one header (search, Ask AILA, sample menu). Login has no chrome. */
export function D1Frame({ children }: { children: React.ReactNode }) {
  const path = usePathname() ?? "";
  const bare = path.replace(/\/+$/, "").endsWith("/login");
  return <DirectionShell>{bare ? children : <AppFrame>{children}</AppFrame>}</DirectionShell>;
}
