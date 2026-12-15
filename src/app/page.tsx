import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { DIRECTIONS } from "@/kit/directions";
import { SAMPLE_LABEL } from "@/kit/data/sample";

const ROWS: { key: "home" | "approvals" | "navigation"; label: string }[] = [
  { key: "home", label: "Home" },
  { key: "approvals", label: "Approvals" },
  { key: "navigation", label: "Getting around" },
];

/** Comparison landing page: three directions, one shared foundation, side by side. */
export default function Landing() {
  return (
    <main id="main" className="mx-auto max-w-page px-6 py-20">
      <p className="text-meta font-semibold uppercase tracking-wider text-primary">CMS redesign &middot; prototype</p>
      <h1 className="mt-2 font-display text-display text-heading">Three directions, one foundation</h1>
      <p className="mt-4 max-w-read text-lead text-body">
        Each direction uses the same AILA tokens, the same components and the same sample records, so the only
        difference is structure and flow. All data is fictional.
      </p>

      <ul className="mt-14 grid gap-6 lg:grid-cols-3">
        {DIRECTIONS.map((d) => (
          <li key={d.slug} className="flex flex-col rounded-panel border border-line bg-surface p-7 shadow-card">
            <span className="flex h-11 w-11 items-center justify-center rounded-card bg-tint text-primary"><d.icon size={21} aria-hidden /></span>
            <p className="mt-6 text-meta text-muted">Direction {d.number} &middot; {d.kind}</p>
            <h2 className="mt-1 font-display text-h2 text-heading">{d.name}</h2>
            <p className="mt-3 text-copy text-body">{d.idea}</p>
            <dl className="mt-6 space-y-4 border-t border-line pt-5">
              {ROWS.map((r) => (
                <div key={r.key}>
                  <dt className="text-meta text-muted">{r.label}</dt>
                  <dd className="text-copy text-heading">{d[r.key]}</dd>
                </div>
              ))}
            </dl>
            <Link href={d.href} className="mt-8 inline-flex items-center gap-1.5 self-start rounded-ctl text-copy font-semibold text-primary hover:underline">
              Open {d.name} <ArrowRight size={16} aria-hidden />
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-6 text-copy text-muted">
        <Link href="/foundation/" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
          <BookOpen size={16} aria-hidden /> Shared foundation: tokens and components
        </Link>
        <Link href="/option-a/" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
          Option A: AILA Classic <ArrowRight size={16} aria-hidden />
        </Link>
        <span>Switch role (Admin or Strategic Advisor) and theme from the &ldquo;{SAMPLE_LABEL}&rdquo; menu inside any direction.</span>
      </div>
    </main>
  );
}
