"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flag, LogOut, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useRole } from "@/kit/role/RoleContext";
import { useStore } from "@/kit/data/store";
import { ORG } from "@/kit/data/cms";
import { A, NAV_GROUPS, isActive } from "./nav";
import { ReportIssueDialog } from "./ReportIssueDialog";

/** Label shown beside the icon rail on hover or keyboard focus when the sidebar is collapsed. */
function RailTip({ text }: { text: string }) {
  return (
    <span aria-hidden className="pointer-events-none absolute left-full top-1/2 z-50 ml-3 hidden -translate-y-1/2 whitespace-nowrap rounded-[6px] bg-heading px-2.5 py-1 text-[12px] font-semibold text-surface shadow-lg group-hover:block group-focus-visible:block">
      {text}
    </span>
  );
}

type Props = { onNavigate?: () => void; collapsed?: boolean; onToggle?: () => void };

/** On desktop the sidebar collapses to a 72px icon rail (onToggle); the phone drawer always shows it in full. */
export function Sidebar({ onNavigate, collapsed = false, onToggle }: Props) {
  const path = usePathname();
  const { isAdmin, userName, role } = useRole();
  const [report, setReport] = useState(false);
  const pending = useStore((s) => s.approvals.filter((a) => a.status === "Awaiting review").length);
  const unread = useStore((s) => s.notifications.filter((n) => n.unread).length);
  const badges: Record<string, number> = { Approvals: pending, Notifications: unread };
  const initials = userName.split(" ").map((p) => p[0]).join("");
  const link = `group relative flex items-center gap-3 h-10 rounded-[8px] text-[14px] border ${collapsed ? "justify-center px-0" : "px-3"}`;

  return (
    <nav aria-label="Main" className="on-dark flex min-h-full flex-col bg-sidebar text-sidebar-text px-3 py-6">
      <div className={`flex items-center mb-4 ${collapsed ? "justify-center" : ""}`}>
        {!collapsed && (
          <Link href={A} onClick={onNavigate} className="flex items-center px-2" >
            <span className="font-display text-[26px] font-bold tracking-[0.12em] text-sidebar-text leading-none">AILA</span>
            <span className="ml-2 text-[12px] uppercase tracking-wider text-sidebar-muted">CMS</span>
          </Link>
        )}
        {onToggle && (
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={!collapsed}
            aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}
            title={collapsed ? "Expand navigation" : "Collapse navigation"}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-sidebar-muted hover:bg-sidebar-hover hover:text-sidebar-text ${collapsed ? "" : "ml-auto"}`}
          >
            {collapsed ? <PanelLeftOpen size={18} aria-hidden /> : <PanelLeftClose size={18} aria-hidden />}
          </button>
        )}
      </div>
      {!collapsed && <p className="px-3 mb-5 text-[13px] text-sidebar-muted truncate">{ORG.name}</p>}
      {NAV_GROUPS.map((g, gi) => {
        const items = g.items.filter((n) => !n.adminOnly || isAdmin);
        return (
          <div key={g.title} className={collapsed && gi ? "mb-3 border-t border-sidebar-border pt-3" : "mb-3"}>
            {!collapsed && <p className="px-3 mb-1 text-[12px] text-sidebar-muted">{g.title}</p>}
            <ul className="space-y-0.5">
              {items.map((item) => {
                const active = isActive(item, path);
                const Icon = item.icon;
                const count = badges[item.label] ?? 0;
                return (
                  <li key={item.href}>
                    <Link href={item.href} onClick={onNavigate} aria-current={active ? "page" : undefined}
                      aria-label={collapsed ? (count > 0 ? `${item.label}, ${count} new` : item.label) : undefined}
                      className={`${link} ${active ? "bg-sidebar-active border-sidebar-active-border font-semibold" : "border-transparent hover:bg-sidebar-hover"}`}>
                      <Icon size={18} aria-hidden />
                      {collapsed ? (
                        <>
                          {count > 0 && <span aria-hidden className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-sidebar-text" />}
                          <RailTip text={count > 0 ? `${item.label} (${count})` : item.label} />
                        </>
                      ) : (
                        <>
                          <span className="flex-1">{item.label}</span>
                          {count > 0 && <span className="text-[13px] text-sidebar-muted">{count}<span className="sr-only"> new</span></span>}
                        </>
                      )}
                    </Link>
                  </li>
                );
              })}
              {g.title === "Administration" && (
                <li><button type="button" onClick={() => setReport(true)} aria-label={collapsed ? "Report an issue" : undefined} className={`${link} w-full border-transparent hover:bg-sidebar-hover`}><Flag size={18} aria-hidden />{collapsed ? <RailTip text="Report an issue" /> : "Report an issue"}</button></li>
              )}
            </ul>
          </div>
        );
      })}
      <div className="mt-auto space-y-1 pt-4">
        <Link href={`${A}/login`} aria-label={collapsed ? `Sign out ${userName}` : undefined} className={`${link} border-transparent hover:bg-sidebar-hover`}><LogOut size={18} aria-hidden />{collapsed ? <RailTip text="Sign out" /> : "Sign out"}</Link>
        <div className={`flex items-center gap-3 border-t border-sidebar-border pt-4 mt-2 ${collapsed ? "justify-center px-0" : "px-3"}`}>
          <span className="w-9 h-9 shrink-0 rounded-full bg-sidebar-active text-sidebar-text font-semibold flex items-center justify-center text-[13px]" aria-hidden title={collapsed ? userName : undefined}>{initials}</span>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-[13px] font-semibold truncate">{userName}</p>
              <p className="text-[12px] text-sidebar-muted">{role === "SAT" ? "Strategic Advisor (SAT)" : "Admin"}</p>
            </div>
          )}
        </div>
      </div>
      <ReportIssueDialog open={report} onClose={() => setReport(false)} />
    </nav>
  );
}
