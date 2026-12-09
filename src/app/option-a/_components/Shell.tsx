"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Leaf } from "lucide-react";
import { Sidebar } from "./Sidebar";
import { PrototypeBar } from "./PrototypeBar";
import { TopBar } from "./TopBar";
import { A } from "./nav";
import { AssistantProvider } from "../_assistant/AssistantProvider";
import { AskAilaButton } from "../_assistant/AskAilaButton";
import { AskAilaPanel } from "../_assistant/AskAilaPanel";

export function Shell({ children }: { children: React.ReactNode }) {
  const [menu, setMenu] = useState(false);
  const path = usePathname();
  if (path === `${A}/login`) return <>{children}</>;

  return (
    <AssistantProvider>
    <div className="h-screen flex flex-col overflow-hidden">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-surface focus:p-2">Skip to content</a>
      <PrototypeBar />
      {/* Phone top bar (cheap phone support) */}
      <div className="lg:hidden flex items-center justify-between h-14 px-4 bg-sidebar text-white">
        <Link href={A} className="flex items-center gap-2 font-display font-bold"><Leaf size={18} className="text-[#9cc79a]" aria-hidden />CMS</Link>
        <div className="flex items-center gap-3">
          <AskAilaButton compact />
          <button onClick={() => setMenu(true)} className="inline-flex items-center gap-2 text-[14px]" aria-label="Open menu"><Menu size={20} aria-hidden />Menu</button>
        </div>
      </div>
      {menu && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMenu(false)} aria-hidden />
          <div className="absolute inset-y-0 left-0 w-[280px]">
            <button onClick={() => setMenu(false)} className="absolute top-4 right-3 z-10 text-white" aria-label="Close menu"><X size={20} /></button>
            <Sidebar onNavigate={() => setMenu(false)} />
          </div>
        </div>
      )}
      <div className="flex flex-1 min-h-0">
        <aside className="hidden lg:block w-[232px] shrink-0 h-full overflow-y-auto"><Sidebar /></aside>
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
