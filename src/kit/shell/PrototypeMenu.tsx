"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, FlaskConical, LayoutGrid, Moon, Sun } from "lucide-react";
import { useRole, type Role } from "../role/RoleContext";
import { useTheme } from "../theme/ThemeContext";
import { SAMPLE_LABEL } from "../data/sample";
import { ListStateSwitch } from "./ListStateSwitch";

const ROLES: { id: Role; label: string }[] = [
  { id: "Admin", label: "Admin (Ellie Marsh)" },
  { id: "SAT", label: "Strategic Advisor (Daniel Okafor)" },
];

/**
 * The only prototype chrome on any screen: one small "Sample data" button. It is also the one place
 * the data is labelled as sample. Inside: view-as role, list state (live, loading, empty, error),
 * light or dark theme, and a link back to the comparison page.
 */
export function PrototypeMenu({ tone = "light" }: { tone?: "light" | "onDark" }) {
  const [open, setOpen] = useState(false);
  const { role, setRole } = useRole();
  const { theme, toggle } = useTheme();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const trigger = tone === "onDark"
    ? "border-white/25 text-white/85 hover:bg-white/10"
    : "border-line text-muted hover:bg-surface-2 hover:text-heading";

  return (
    <div ref={root} className="relative">
      <button
        ref={button}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="prototype-menu"
        title="Prototype settings: role and theme"
        className={`inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 text-meta font-semibold sm:px-3 ${trigger}`}
      >
        <FlaskConical size={14} aria-hidden />
        <span className="sr-only sm:not-sr-only">{SAMPLE_LABEL}</span>
      </button>
      {open && (
        <div id="prototype-menu" className="animate-slide-in absolute right-0 top-10 z-50 w-72 rounded-[10px] border border-line bg-surface p-2 text-copy shadow-raised">
          <p className="px-3 pb-2 pt-1 text-meta text-muted">Prototype with fictional sample data. Nothing is saved.</p>
          <p className="px-3 pt-2 text-meta font-semibold uppercase tracking-wider text-muted" id="view-as">View as</p>
          <div role="group" aria-labelledby="view-as">
            {ROLES.map((r) => (
              <button key={r.id} type="button" aria-pressed={role === r.id} onClick={() => setRole(r.id)}
                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-heading hover:bg-surface-2">
                <Check size={15} className={role === r.id ? "text-primary" : "invisible"} aria-hidden />
                {r.label}
              </button>
            ))}
          </div>
          <div className="my-2 border-t border-line" />
          <ListStateSwitch />
          <div className="my-2 border-t border-line" />
          <button type="button" onClick={toggle} className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-heading hover:bg-surface-2">
            {theme === "dark" ? <Sun size={15} aria-hidden /> : <Moon size={15} aria-hidden />}
            {theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          </button>
          <Link href="/" className="flex items-center gap-2 rounded-md px-3 py-2 text-heading hover:bg-surface-2">
            <LayoutGrid size={15} aria-hidden /> Compare all directions
          </Link>
        </div>
      )}
    </div>
  );
}
