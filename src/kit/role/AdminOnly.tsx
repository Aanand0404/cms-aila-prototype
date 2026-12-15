"use client";
import { Lock } from "lucide-react";
import { useRole } from "./RoleContext";

/**
 * Guards Admin-only screens (Users, settings). SATs never see the nav entry, and if they type the
 * address they get this message instead of the page. Roles and permissions are unchanged.
 */
export function AdminOnly({ children }: { children: React.ReactNode }) {
  const { isAdmin } = useRole();
  if (isAdmin) return <>{children}</>;
  return (
    <div className="mx-auto max-w-read py-24 text-center">
      <Lock size={28} className="mx-auto text-muted" aria-hidden />
      <h1 className="mt-4 text-h2">You do not have access to this page</h1>
      <p className="mt-2 text-copy text-muted">Users and settings are managed by University Admins.</p>
    </div>
  );
}
