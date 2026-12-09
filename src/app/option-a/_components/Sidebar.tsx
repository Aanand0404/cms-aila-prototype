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
    <nav aria-label="Main" className="flex min-h-full flex-col bg-sidebar text-sidebar-text px-3 py-5">
      <Link href={A} onClick={onNavigate} className="flex items-center px-2 mb-4" aria-label="AILA CMS, Dashboard">
        <span className="font-display text-[26px] font-bold tracking-[0.12em] text-white leading-none">AILA</span>
        <span className="ml-2 text-[11px] uppercase tracking-wider text-sidebar-text/80">CMS</span>
      </Link>
      <div className="flex items-center gap-2.5 rounded-[8px] bg-sidebar-hover px-3 py-2 mb-4">
        <span className="w-8 h-8 rounded-[6px] bg-[#9cc79a] text-sidebar font-bold text-[12px] flex items-center justify-center">{ORG.initials}</span>
        <div className="min-w-0"><p className="text-white text-[13px] font-semibold truncate">{ORG.name}</p><p className="text-[10px] uppercase tracking-wider">{ORG.sub}</p></div>
      </div>
      {NAV_GROUPS.map((g) => {
        const items = g.items.filter((n) => !n.adminOnly || isAdmin);
        return (
          <div key={g.title} className="mb-3">
            <p className="px-3 mb-1 text-[11px] uppercase tracking-wider text-sidebar-text/70">{g.title}</p>
            <ul className="space-y-0.5">
              {items.map((item) => {
                const active = isActive(item, path);
                const Icon = item.icon;
                const count = badges[item.label] ?? 0;
                return (
                  <li key={item.href}>
                    <Link href={item.href} onClick={onNavigate} aria-current={active ? "page" : undefined}
                      className={`${link} ${active ? "bg-sidebar-active border-[#3f6b5b] text-white font-semibold" : "border-transparent hover:bg-sidebar-hover"}`}>
                      <Icon size={18} aria-hidden />
                      <span className="flex-1">{item.label}</span>
                      {count > 0 && <span className="min-w-6 h-6 px-1.5 rounded-full bg-[#9cc79a] text-sidebar text-[12px] font-bold flex items-center justify-center" aria-label={`${count} new`}>{count}</span>}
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
        <div className="flex items-center gap-3 rounded-[8px] bg-sidebar-hover px-3 py-2.5">
          <span className="w-9 h-9 rounded-full bg-[#9cc79a] text-sidebar font-bold flex items-center justify-center text-[13px]">{initials}</span>
          <div className="min-w-0">
            <p className="text-white text-[13px] font-semibold truncate">{userName}</p>
            <p className="text-[12px] text-sidebar-text/80">{role === "SAT" ? "Strategic Advisor (SAT)" : "University Admin"}</p>
          </div>
        </div>
      </div>
      <ReportIssueDialog open={report} onClose={() => setReport(false)} />
    </nav>
  );
}
