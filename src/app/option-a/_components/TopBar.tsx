"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { AskAilaButton } from "../_assistant/AskAilaButton";
import { A } from "./nav";
import { NotificationBell } from "./notifications/NotificationBell";

/** AILA-style header utilities: record search, Ask AILA, notifications. Page titles and primary actions live in PageHeader. */
export function TopBar() {
  const [q, setQ] = useState("");
  const router = useRouter();
  return (
    <header className="hidden lg:flex items-center gap-3 h-[64px] px-9 bg-bg border-b border-line">
      <form
        role="search"
        className="relative w-[360px]"
        onSubmit={(e) => { e.preventDefault(); if (q.trim()) router.push(`${A}/students?q=${encodeURIComponent(q.trim())}`); }}
      >
        <label htmlFor="global-search" className="sr-only">Search students</label>
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
        <input id="global-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search students by name or email" className="w-full h-10 rounded-[6px] border border-line bg-surface pl-9 pr-3 text-[14px] text-heading placeholder:text-muted" />
      </form>
      <div className="ml-auto flex items-center gap-2">
        <AskAilaButton />
        <NotificationBell />
      </div>
    </header>
  );
}
