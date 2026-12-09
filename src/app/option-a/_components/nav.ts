import { LayoutDashboard, Bell, Building2, GraduationCap, FileSignature, UploadCloud, GitPullRequestArrow, CheckSquare, ShieldCheck, FileInput, Users, type LucideIcon } from "lucide-react";

export const A = "/option-a";

export type NavItem = { label: string; href: string; icon: LucideIcon; adminOnly?: boolean };
export type NavGroup = { title: string; items: NavItem[] };

/** Same groups and items as the real CMS sidebar. AILA Assistant lives in the header (Ask AILA); Users is Admin only. */
export const NAV_GROUPS: NavGroup[] = [
  { title: "Overview", items: [
    { label: "Dashboard", href: A, icon: LayoutDashboard },
    { label: "Notifications", href: `${A}/notifications`, icon: Bell },
  ] },
  { title: "Contracts", items: [
    { label: "Companies", href: `${A}/companies`, icon: Building2 },
    { label: "Students", href: `${A}/students`, icon: GraduationCap },
    { label: "Contracts", href: `${A}/contracts`, icon: FileSignature },
    { label: "Bulk Upload", href: `${A}/bulk-upload`, icon: UploadCloud },
    { label: "Variations", href: `${A}/variations`, icon: GitPullRequestArrow },
    { label: "Approvals", href: `${A}/approvals`, icon: CheckSquare },
    { label: "Compliance", href: `${A}/compliance`, icon: ShieldCheck },
  ] },
  { title: "Tools", items: [{ label: "Import Contract", href: `${A}/import`, icon: FileInput }] },
  { title: "Administration", items: [{ label: "Users", href: `${A}/users`, icon: Users, adminOnly: true }] },
];

/** Flat list (kept for other modules). */
export const NAV: NavItem[] = NAV_GROUPS.flatMap((g) => g.items);

/** Exact match for Dashboard; otherwise the item's path or anything below it. */
export function isActive(item: NavItem, path: string): boolean {
  const p = path.replace(/\/$/, "") || A;
  if (item.href === A) return p === A;
  return p === item.href || p.startsWith(`${item.href}/`);
}
