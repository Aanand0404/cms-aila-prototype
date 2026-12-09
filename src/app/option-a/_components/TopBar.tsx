"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Bell, Plus, Search } from "lucide-react";
import { useStore } from "@/kit/data/store";
import { AskAilaButton } from "../_assistant/AskAilaButton";
import { A } from "./nav";

/** AILA-style header utilities: record search, Ask AILA, notifications. Page titles and primary actions live in PageHeader. */
export function TopBar() {
  const unread = useStore((s) => s.notifications.filter((n) => n.unread).length);
  const [q, setQ] = useState("");
  const router = useRouter();
  return (
    <div className="hidden lg:flex items-center gap-3 h-[64px] px-9 bg-surface border-b border-line">
      <form
        role="search"
        className="relative w-[360px]"
        onSubmit={(e) => { e.preventDefault(); if (q.trim()) router.push(`${A}/students?q=${encodeURIComponent(q.trim())}`); }}
      >
        <label htmlFor="global-search" className="sr-only">Search students</label>
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
        <input id="global-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search students by name or email" className="w-full h-10 rounded-[6px] border border-line bg-bg pl-9 pr-3 text-[14px] text-heading placeholder:text-muted" />
      </form>
      <div className="ml-auto flex items-center gap-2">
        <AskAilaButton />
        <Link href={`${A}/contracts/new`} className="inline-flex items-center gap-2 h-10 px-3.5 rounded-[6px] border border-line text-[14px] font-semibold text-heading hover:bg-surface-2"><Plus size={16} aria-hidden />New Contract</Link>
        <Link href={`${A}/notifications`} aria-label={`Notifications, ${unread} unread`} title="Notifications" className="relative inline-flex items-center justify-center w-10 h-10 rounded-[6px] border border-line text-heading hover:bg-surface-2">
          <Bell size={18} aria-hidden />
          {unread > 0 && <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-primary text-on-primary text-[11px] font-bold flex items-center justify-center">{unread}</span>}
        </Link>
      </div>
    </div>
  );
}
