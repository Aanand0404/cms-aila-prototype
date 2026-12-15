"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Leaf, LogOut, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useRole } from "@/kit/role/RoleContext";
import { useStore } from "@/kit/data/store";
import { approvalTasks } from "@/kit/data/tasks";
import { NAV } from "./nav";
import { BASE, to } from "./href";

function isActive(path: string, section: string) {
  const p = path.replace(/\/+$/, "");
  if (!section) return p === BASE;
  return p === `${BASE}/${section}` || p.startsWith(`${BASE}/${section}/`);
}

/** Label shown beside the icon rail on hover or keyboard focus when the sidebar is collapsed. */
function RailTip({ text }: { text: string }) {
  return (
    <span aria-hidden className="pointer-events-none absolute left-full top-1/2 z-50 ml-3 hidden -translate-y-1/2 whitespace-nowrap rounded-ctl bg-heading px-2.5 py-1 text-meta font-semibold text-surface shadow-raised group-hover:block group-focus-visible:block">
      {text}
    </span>
  );
}

type Props = { onNavigate?: () => void; collapsed?: boolean; onToggle?: () => void };

/** Forest sidebar in the AILA style: one quiet list, counts only where they mean work.
 *  On desktop it collapses to an icon rail (onToggle); the phone drawer always shows it in full. */
export function Sidebar({ onNavigate, collapsed = false, onToggle }: Props) {
  const path = usePathname() ?? "";
  const { isAdmin, userName, role } = useRole();
  const approvals = useStore((s) => s.approvals);
  const notifications = useStore((s) => s.notifications);
  const counts = { approvals: approvalTasks(approvals).length, notifications: notifications.filter((n) => n.unread).length };

  return (
    <div className="flex h-full flex-col bg-forest text-white">
      <div className={`flex h-16 shrink-0 items-center gap-2.5 ${collapsed ? "justify-center px-3" : "px-5"}`}>
        {!collapsed && (
          <>
            <span className="flex h-8 w-8 items-center justify-center rounded-ctl bg-white/10"><Leaf size={16} aria-hidden /></span>
            <span className="font-display text-h3 tracking-tight">CMS</span>
            <span className="text-meta text-white/70">Placements</span>
          </>
        )}
        {onToggle && (
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={!collapsed}
            aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}
            title={collapsed ? "Expand navigation" : "Collapse navigation"}
            className={`flex h-9 w-9 items-center justify-center rounded-ctl text-white/80 hover:bg-white/8 hover:text-white ${collapsed ? "" : "ml-auto"}`}
          >
            {collapsed ? <PanelLeftOpen size={18} aria-hidden /> : <PanelLeftClose size={18} aria-hidden />}
          </button>
        )}
      </div>
      <nav aria-label="Main" className={`flex-1 py-2 ${collapsed ? "overflow-visible px-3" : "overflow-y-auto px-3"}`}>
        {NAV.map((group, gi) => (
          <div key={gi} className={gi ? (collapsed ? "mt-3 border-t border-white/10 pt-3" : "mt-6") : ""}>
            {group.label && !collapsed && <p className="px-3 pb-2 text-meta uppercase tracking-[0.08em] text-white/60">{group.label}</p>}
            <ul className="space-y-0.5">
              {group.items.filter((i) => !i.adminOnly || isAdmin).map((item) => {
                const active = isActive(path, item.section);
                const count = item.count ? counts[item.count] : 0;
                const Icon = item.icon;
                return (
                  <li key={item.label}>
                    <Link
                      href={to(item.section)}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      aria-label={collapsed ? (count > 0 ? `${item.label}, ${count} waiting` : item.label) : undefined}
                      className={`group relative flex h-10 items-center gap-3 rounded-ctl text-copy transition-colors ${collapsed ? "justify-center px-0" : "px-3"} ${active ? "bg-white/12 text-white font-semibold" : "text-white/80 hover:bg-white/8 hover:text-white"}`}
                    >
                      <Icon size={17} aria-hidden />
                      {collapsed ? (
                        <>
                          {count > 0 && <span aria-hidden className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-white" />}
                          <RailTip text={count > 0 ? `${item.label} (${count})` : item.label} />
                        </>
                      ) : (
                        <>
                          <span className="flex-1">{item.label}</span>
                          {count > 0 && <span className="text-meta text-white/80" aria-label={`${count} waiting`}>{count}</span>}
                        </>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      {collapsed ? (
        <div className="flex justify-center border-t border-white/10 px-3 py-4">
          <Link href={to("login")} aria-label={`Sign out ${userName}`} className="group relative flex h-10 w-10 items-center justify-center rounded-ctl text-white/80 hover:bg-white/8 hover:text-white">
            <LogOut size={17} aria-hidden />
            <RailTip text="Sign out" />
          </Link>
        </div>
      ) : (
      <div className="border-t border-white/10 px-5 py-4">
        <p className="text-copy font-semibold">{userName}</p>
        <p className="text-meta text-white/70">{role === "Admin" ? "University Admin" : "Strategic Advisor"}</p>
        <Link href={to("login")} className="mt-3 inline-flex items-center gap-2 text-meta text-white/80 hover:text-white">
          <LogOut size={14} aria-hidden /> Sign out
        </Link>
      </div>
      )}
    </div>
  );
}
