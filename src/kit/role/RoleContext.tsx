"use client";
import { createContext, useCallback, useContext, useSyncExternalStore } from "react";
import { Loader2 } from "lucide-react";

export type Role = "Admin" | "SAT";

type RoleState = { role: Role; setRole: (r: Role) => void; isAdmin: boolean; userName: string };

const RoleCtx = createContext<RoleState | null>(null);
const KEY = "cms-role";
const EVENT = "cms-role-change";

function read(): Role {
  const saved = window.localStorage.getItem(KEY);
  return saved === "SAT" ? "SAT" : "Admin";
}
function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => { window.removeEventListener(EVENT, cb); window.removeEventListener("storage", cb); };
}

/**
 * The role is read from storage synchronously on the client. During server rendering (and the static export)
 * it is unknown, so a neutral loader renders instead of any role-specific screen: no page ever shows as Admin first.
 */
export function RoleProvider({ children }: { children: React.ReactNode }) {
  const role = useSyncExternalStore<Role | null>(subscribe, read, () => null);
  const setRole = useCallback((r: Role) => {
    window.localStorage.setItem(KEY, r);
    window.dispatchEvent(new Event(EVENT));
  }, []);
  if (!role) {
    return (
      <div className="h-screen flex items-center justify-center gap-2 text-muted text-[14px]" role="status">
        <Loader2 size={18} className="animate-spin" aria-hidden />Loading your workspace
      </div>
    );
  }
  const userName = role === "Admin" ? "Ellie Marsh" : "Daniel Okafor";
  return <RoleCtx.Provider value={{ role, setRole, isAdmin: role === "Admin", userName }}>{children}</RoleCtx.Provider>;
}

export function useRole(): RoleState {
  const ctx = useContext(RoleCtx);
  if (!ctx) throw new Error("useRole must be used inside RoleProvider");
  return ctx;
}
