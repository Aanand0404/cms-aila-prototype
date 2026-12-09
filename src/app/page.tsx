import Link from "next/link";
import { ArrowRight, LayoutPanelLeft, ListTodo } from "lucide-react";

const OPTIONS = [
  { href: "/option-a", label: "Option A", name: "AILA Classic", icon: LayoutPanelLeft, text: "A sibling of AILA: left sidebar, summary-card home, full tables with filters and a dedicated upload page." },
  { href: "/option-b", label: "Option B", name: "Task-first Workspace", icon: ListTodo, text: "Built around what needs you today: slim top bar, task inbox with inline actions, side-panel details and drop-anywhere upload." },
];

export default function Landing() {
  return (
    <main className="mx-auto flex min-h-screen max-w-[1040px] flex-col justify-center px-6 py-16">
      <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">CMS redesign · prototypes with sample data</p>
      <h1 className="mb-3 text-4xl font-bold">Two ways to redesign the CMS in AILA&apos;s theme</h1>
      <p className="mb-10 max-w-2xl text-[15px] text-muted">Same theme, same CMS functions and records. Different structure and flow. Use the role switcher inside each option to compare what Admins and Strategic Advisors see.</p>
      <div className="grid gap-6 md:grid-cols-2">
        {OPTIONS.filter((o) => o.href !== "/option-b" || process.env.NEXT_PUBLIC_SHOW_OPTION_B === "1").map((o) => (
          <Link key={o.href} href={o.href} className="group rounded-[12px] border border-line bg-surface p-7 shadow-card transition-colors hover:border-primary">
            <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-[10px] bg-tint text-primary"><o.icon size={24} aria-hidden /></span>
            <p className="text-sm font-semibold text-muted">{o.label}</p>
            <h2 className="mb-2 text-2xl font-bold">{o.name}</h2>
            <p className="mb-5 text-[15px]">{o.text}</p>
            <span className="inline-flex items-center gap-1.5 font-semibold text-primary">Open {o.label} <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden /></span>
          </Link>
        ))}
      </div>
    </main>
  );
}
