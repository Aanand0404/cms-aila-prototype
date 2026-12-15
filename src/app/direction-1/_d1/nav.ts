import { Bell, Building2, CheckSquare, FileText, GitCompare, GraduationCap, LayoutDashboard, ShieldCheck, Upload, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type NavItem = { label: string; section: string; icon: LucideIcon; adminOnly?: boolean; count?: "approvals" | "notifications" };
export type NavGroup = { label?: string; items: NavItem[] };

/** Three short groups: today's work, records, tools. Users only appears for Admins (roles unchanged). */
export const NAV: NavGroup[] = [
  {
    items: [
      { label: "Dashboard", section: "", icon: LayoutDashboard },
      { label: "Approvals", section: "approvals", icon: CheckSquare, count: "approvals" },
      { label: "Compliance", section: "compliance", icon: ShieldCheck },
    ],
  },
  {
    label: "Records",
    items: [
      { label: "Students", section: "students", icon: GraduationCap },
      { label: "Companies", section: "companies", icon: Building2 },
      { label: "Contracts", section: "contracts", icon: FileText },
      { label: "Variations", section: "variations", icon: GitCompare },
    ],
  },
  {
    label: "Tools",
    items: [
      { label: "Upload and import", section: "upload", icon: Upload },
      { label: "Notifications", section: "notifications", icon: Bell, count: "notifications" },
      { label: "Users", section: "users", icon: Users, adminOnly: true },
    ],
  },
];
