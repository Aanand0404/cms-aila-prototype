"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useRole } from "@/kit/role/RoleContext";
import { useToast } from "@/kit/ui/Toast";
import { A } from "./nav";

/** Admin-only screens. SATs never see a link to these; a pasted URL redirects to the Dashboard and the content never renders. */
export function AdminOnly({ children }: { children: React.ReactNode }) {
  const { isAdmin } = useRole();
  const router = useRouter();
  const toast = useToast();
  useEffect(() => {
    if (!isAdmin) {
      toast.error("That page is for Admins only, so you are back on the Dashboard.");
      router.replace(A);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAdmin]);
  if (!isAdmin) return <p className="text-muted text-[14px]" role="status">Redirecting to the Dashboard</p>;
  return <>{children}</>;
}
