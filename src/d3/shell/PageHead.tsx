import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { d3Href } from "../links";

type Crumb = { label: string; href?: string };

/**
 * Page heading with context links back up (Briefing, then the list). Holds at most one primary
 * action, so each screen keeps a single obvious next step.
 */
export function PageHead({ crumbs = [], title, sub, action }: { crumbs?: Crumb[]; title: string; sub?: React.ReactNode; action?: React.ReactNode }) {
  const trail: Crumb[] = [{ label: "Briefing", href: d3Href() }, ...crumbs];
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-meta text-muted">
            {trail.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1">
                {i > 0 && <ChevronRight size={12} aria-hidden />}
                {c.href ? <Link href={c.href} className="underline-offset-4 hover:text-heading hover:underline">{c.label}</Link> : <span aria-current="page">{c.label}</span>}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="mt-2 font-display text-h1 text-heading">{title}</h1>
        {sub && <p className="mt-1 text-copy text-muted">{sub}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
