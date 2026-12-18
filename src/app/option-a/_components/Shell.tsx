"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Sidebar } from "./Sidebar";
import { Logo } from "./Logo";
import { PrototypeBar } from "./PrototypeBar";
import { TopBar } from "./TopBar";
import { A } from "./nav";
import { AssistantProvider } from "../_assistant/AssistantProvider";
import { AskAilaButton } from "../_assistant/AskAilaButton";
import { NotificationBell } from "./notifications/NotificationBell";
import { AskAilaPanel } from "../_assistant/AskAilaPanel";

const COLLAPSE_KEY = "cms-oa-nav-collapsed";

/** Desktop sidebar collapse, remembered between visits. */
function useCollapsed() {
  const [collapsed, setCollapsed] = useState(false);
  useEffect(() => { setCollapsed(localStorage.getItem(COLLAPSE_KEY) === "1"); }, []);
  const toggle = () => setCollapsed((c) => { localStorage.setItem(COLLAPSE_KEY, c ? "0" : "1"); return !c; });
  return { collapsed, toggle };
}

export function Shell({ children }: { children: React.ReactNode }) {
  const [menu, setMenu] = useState(false);
  const path = usePathname();
  const { collapsed, toggle } = useCollapsed();
  if (path === `${A}/login`) return <>{children}</>;

  return (
    <AssistantProvider>
    <div className="h-screen flex flex-col overflow-hidden">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-surface focus:p-2">Skip to content</a>
      <PrototypeBar />
      {/* Phone top bar (cheap phone support) */}
      <header className="relative lg:hidden flex items-center justify-between h-14 px-4 bg-sidebar text-sidebar-text on-dark">
        <Link href={A} aria-label="AILA CMS home" className="flex items-center"><Logo height={20} /></Link>
        <div className="flex items-center gap-3">
          <AskAilaButton compact />
          <NotificationBell dark />
          <button onClick={() => setMenu(true)} className="inline-flex h-9 items-center gap-2 px-1 text-[14px]"><Menu size={20} aria-hidden />Menu</button>
        </div>
      </header>
      {menu && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-forest/45" onClick={() => setMenu(false)} aria-hidden />
          <div className="absolute inset-y-0 left-0 w-[280px]">
            <button onClick={() => setMenu(false)} className="on-dark absolute top-3 right-3 z-10 inline-flex w-8 h-8 items-center justify-center text-sidebar-text" aria-label="Close menu"><X size={20} aria-hidden /></button>
            <Sidebar onNavigate={() => setMenu(false)} />
          </div>
        </div>
      )}
      <div className="flex flex-1 min-h-0">
        <aside className={`relative z-20 hidden lg:block shrink-0 h-full transition-[width] ${collapsed ? "w-[64px] overflow-visible" : "w-[224px] overflow-y-auto"}`}><Sidebar collapsed={collapsed} onToggle={toggle} /></aside>
        <div className="flex-1 min-w-0 flex flex-col overflow-y-auto">
          <TopBar />
          <main id="main" className="flex-1 px-4 py-6 md:px-9 md:py-8 max-w-[1440px] w-full">{children}</main>
        </div>
      </div>
    </div>
    <AskAilaPanel />
    </AssistantProvider>
  );
}
