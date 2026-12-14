"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GlobalSearch } from "@/kit/shell/GlobalSearch";
import { AskAilaButton } from "@/kit/assistant/AskAilaButton";
import { PrototypeMenu } from "@/kit/shell/PrototypeMenu";
import { useStore } from "@/kit/data/store";
import { BASE, queueOf } from "../_lib/queue";

const NAV = [
  { href: "", label: "Home" },
  { href: "approvals", label: "Approvals" },
  { href: "students", label: "Students" },
  { href: "companies", label: "Companies" },
  { href: "contracts", label: "Contracts" },
  { href: "upload", label: "Upload" },
];

/** One quiet top bar: brand, six text links, the one search, Ask AILA and the prototype menu. */
export function Header() {
  const path = (usePathname() ?? "").replace(/\/$/, "");
  const waiting = useStore((s) => queueOf(s.approvals).length);
  const isActive = (href: string) => (href ? path.startsWith(`${BASE}/${href}`) : path === BASE);

  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-page flex-wrap items-center gap-x-6 gap-y-2 px-6 py-3 lg:h-16 lg:flex-nowrap lg:py-0">
        <Link href={`${BASE}/`} className="font-display text-h3 font-semibold text-heading">CMS</Link>
        <nav aria-label="Main" className="order-3 -mx-2 flex w-full gap-1 overflow-x-auto lg:order-none lg:w-auto">
          {NAV.map((n) => (
            <Link
              key={n.label}
              href={`${BASE}/${n.href ? `${n.href}/` : ""}`}
              aria-current={isActive(n.href) ? "page" : undefined}
              className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-ctl px-2.5 text-copy ${isActive(n.href) ? "bg-tint font-semibold text-heading" : "text-body hover:bg-surface-2"}`}
            >
              {n.label}
              {n.href === "approvals" && waiting > 0 && (
                <span className="rounded-full bg-surface-2 px-1.5 text-meta font-semibold text-heading" aria-label={`${waiting} waiting`}>{waiting}</span>
              )}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex min-w-0 flex-1 items-center justify-end gap-3 lg:ml-0">
          <div className="hidden min-w-0 max-w-[300px] flex-1 md:block"><GlobalSearch base={BASE} /></div>
          <AskAilaButton compact />
          <PrototypeMenu />
        </div>
        <div className="order-4 w-full md:hidden"><GlobalSearch base={BASE} /></div>
      </div>
    </header>
  );
}
