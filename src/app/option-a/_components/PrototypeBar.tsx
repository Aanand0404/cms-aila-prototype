"use client";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Moon, Sun, ArrowLeftRight } from "lucide-react";
import { useRole, type Role } from "@/kit/role/RoleContext";
import { useTheme } from "@/kit/theme/ThemeContext";
import { useToast } from "@/kit/ui/Toast";

const STATES = ["live", "loading", "empty", "error"] as const;

/** Reviewer tools only (not part of the CMS design): role switcher, state switcher, theme, option switch. */
export function PrototypeBar() {
  const { role, setRole } = useRole();
  const { theme, toggle } = useTheme();
  const toast = useToast();
  const path = usePathname();
  const params = useSearchParams();
  const router = useRouter();
  const current = params.get("state") ?? "live";

  const pick = (r: Role) => { setRole(r); toast.success(`Now viewing as ${r === "SAT" ? "Strategic Advisor (SAT)" : "Admin"}`); };
  const setState = (s: string) => router.push(s === "live" ? path : `${path}?state=${s}`);
  const seg = (on: boolean) => `px-2.5 h-7 rounded-[5px] text-[12px] font-semibold ${on ? "bg-sidebar-text text-sidebar" : "text-sidebar-text hover:bg-sidebar-hover"}`;

  return (
    <div className="on-dark bg-sidebar text-sidebar-text text-[12px] px-4 py-1.5 border-b border-sidebar-border flex flex-wrap items-center gap-x-5 gap-y-1.5" role="region" aria-label="Prototype controls">
      <span className="font-semibold tracking-wide">Prototype: Option A, sample data</span>
      <div className="flex items-center gap-1.5" role="group" aria-label="View as role">
        <span className="text-sidebar-muted">View as</span>
        <div className="flex gap-0.5 rounded-[6px] bg-sidebar-hover p-0.5">
          {(["Admin", "SAT"] as Role[]).map((r) => (
            <button key={r} onClick={() => pick(r)} aria-pressed={role === r} className={seg(role === r)}>{r}</button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-1.5" role="group" aria-label="Demo list state">
        <span className="text-sidebar-muted">List state</span>
        <div className="flex gap-0.5 rounded-[6px] bg-sidebar-hover p-0.5">
          {STATES.map((s) => (
            <button key={s} onClick={() => setState(s)} aria-pressed={current === s} className={`${seg(current === s)} capitalize`}>{s}</button>
          ))}
        </div>
      </div>
      <div className="ml-auto flex items-center gap-3">
        <button onClick={toggle} className="inline-flex h-7 items-center gap-1.5 hover:underline" aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}>
          {theme === "light" ? <Moon size={14} aria-hidden /> : <Sun size={14} aria-hidden />}{theme === "light" ? "Dark" : "Light"}
        </button>
        {process.env.NEXT_PUBLIC_SHOW_OPTION_B === "1" && (
          <Link href="/option-b" className="inline-flex items-center gap-1.5 hover:underline"><ArrowLeftRight size={14} aria-hidden />Option B</Link>
        )}
        <Link href="/" className="inline-flex h-7 items-center hover:underline">All options</Link>
      </div>
    </div>
  );
}
