"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flag, LogOut } from "lucide-react";
import { useRole } from "@/kit/role/RoleContext";
import { useStore } from "@/kit/data/store";
import { ORG } from "@/kit/data/cms";
import { A, NAV_GROUPS, isActive } from "./nav";
import { ReportIssueDialog } from "./ReportIssueDialog";

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const path = usePathname();
  const { isAdmin, userName, role } = useRole();
  const [report, setReport] = useState(false);
  const pending = useStore((s) => s.approvals.filter((a) => a.status === "Awaiting review").length);
  const unread = useStore((s) => s.notifications.filter((n) => n.unread).length);
  const badges: Record<string, number> = { Approvals: pending, Notifications: unread };
  const initials = userName.split(" ").map((p) => p[0]).join("");
  const link = "flex items-center gap-3 h-10 px-3 rounded-[8px] text-[14px] border";

  return (
    <nav aria-label="Main" className="on-dark flex min-h-full flex-col bg-sidebar text-sidebar-text px-3 py-6">
      <Link href={A} onClick={onNavigate} className="flex items-center px-2 mb-4" >
        <span className="font-display text-[26px] font-bold tracking-[0.12em] text-sidebar-text leading-none">AILA</span>
        <span className="ml-2 text-[12px] uppercase tracking-wider text-sidebar-muted">CMS</span>
      </Link>
      <p className="px-3 mb-5 text-[13px] text-sidebar-muted truncate">{ORG.name}</p>
      {NAV_GROUPS.map((g) => {
        const items = g.items.filter((n) => !n.adminOnly || isAdmin);
        return (
          <div key={g.title} className="mb-3">
            <p className="px-3 mb-1 text-[12px] text-sidebar-muted">{g.title}</p>
            <ul className="space-y-0.5">
              {items.map((item) => {
                const active = isActive(item, path);
                const Icon = item.icon;
                const count = badges[item.label] ?? 0;
                return (
                  <li key={item.href}>
                    <Link href={item.href} onClick={onNavigate} aria-current={active ? "page" : undefined}
                      className={`${link} ${active ? "bg-sidebar-active border-sidebar-active-border font-semibold" : "border-transparent hover:bg-sidebar-hover"}`}>
                      <Icon size={18} aria-hidden />
                      <span className="flex-1">{item.label}</span>
                      {count > 0 && <span className="text-[13px] text-sidebar-muted">{count}<span className="sr-only"> new</span></span>}
                    </Link>
                  </li>
                );
              })}
              {g.title === "Administration" && (
                <li><button type="button" onClick={() => setReport(true)} className={`${link} w-full border-transparent hover:bg-sidebar-hover`}><Flag size={18} aria-hidden />Report an issue</button></li>
              )}
            </ul>
          </div>
        );
      })}
      <div className="mt-auto space-y-1 pt-4">
        <Link href={`${A}/login`} className={`${link} border-transparent hover:bg-sidebar-hover`}><LogOut size={18} aria-hidden />Sign out</Link>
        <div className="flex items-center gap-3 border-t border-sidebar-border px-3 pt-4 mt-2">
          <span className="w-9 h-9 rounded-full bg-sidebar-active text-sidebar-text font-semibold flex items-center justify-center text-[13px]" aria-hidden>{initials}</span>
          <div className="min-w-0">
            <p className="text-[13px] font-semibold truncate">{userName}</p>
            <p className="text-[12px] text-sidebar-muted">{role === "SAT" ? "Strategic Advisor (SAT)" : "Admin"}</p>
          </div>
        </div>
      </div>
      <ReportIssueDialog open={report} onClose={() => setReport(false)} />
    </nav>
  );
}
