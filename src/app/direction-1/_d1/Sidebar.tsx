"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Leaf, LogOut } from "lucide-react";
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

/** Forest sidebar in the AILA style: one quiet list, counts only where they mean work. */
export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const path = usePathname() ?? "";
  const { isAdmin, userName, role } = useRole();
  const approvals = useStore((s) => s.approvals);
  const notifications = useStore((s) => s.notifications);
  const counts = { approvals: approvalTasks(approvals).length, notifications: notifications.filter((n) => n.unread).length };

  return (
    <div className="flex h-full flex-col bg-forest text-white">
      <div className="flex items-center gap-2.5 px-5 h-16 shrink-0">
        <span className="flex h-8 w-8 items-center justify-center rounded-ctl bg-white/10"><Leaf size={16} aria-hidden /></span>
        <span className="font-display text-h3 tracking-tight">CMS</span>
        <span className="text-meta text-white/70">Placements</span>
      </div>
      <nav aria-label="Main" className="flex-1 overflow-y-auto px-3 py-2">
        {NAV.map((group, gi) => (
          <div key={gi} className={gi ? "mt-6" : ""}>
            {group.label && <p className="px-3 pb-2 text-meta uppercase tracking-[0.08em] text-white/60">{group.label}</p>}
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
                      className={`flex items-center gap-3 rounded-ctl px-3 h-10 text-copy transition-colors ${active ? "bg-white/12 text-white font-semibold" : "text-white/80 hover:bg-white/8 hover:text-white"}`}
                    >
                      <Icon size={17} aria-hidden />
                      <span className="flex-1">{item.label}</span>
                      {count > 0 && <span className="text-meta text-white/80" aria-label={`${count} waiting`}>{count}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="border-t border-white/10 px-5 py-4">
        <p className="text-copy font-semibold">{userName}</p>
        <p className="text-meta text-white/70">{role === "Admin" ? "University Admin" : "Strategic Advisor"}</p>
        <Link href={to("login")} className="mt-3 inline-flex items-center gap-2 text-meta text-white/80 hover:text-white">
          <LogOut size={14} aria-hidden /> Sign out
        </Link>
      </div>
    </div>
  );
}
