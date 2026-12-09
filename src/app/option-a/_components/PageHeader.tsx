import Link from "next/link";
import { ChevronRight } from "lucide-react";

export type Crumb = { label: string; href?: string };

/** Title left; ONE primary action and the More menu on the right. */
export function PageHeader({ title, subtitle, crumbs, primary, more, badge }: {
  title: string; subtitle?: string; crumbs?: Crumb[]; primary?: React.ReactNode; more?: React.ReactNode; badge?: React.ReactNode;
}) {
  return (
    <header className="mb-7">
      {crumbs && crumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="mb-2">
          <ol className="flex flex-wrap items-center gap-1 text-[13px] text-muted">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1">
                {c.href ? <Link href={c.href} className="hover:text-primary hover:underline">{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                {i < crumbs.length - 1 && <ChevronRight size={14} aria-hidden />}
              </li>
            ))}
          </ol>
        </nav>
      )}
      <div className="flex flex-wrap items-start gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-[24px] md:text-[28px] font-bold leading-tight">{title}</h1>
            {badge}
          </div>
          {subtitle && <p className="mt-1 text-[14px] text-muted">{subtitle}</p>}
        </div>
        {(primary || more) && <div className="flex items-center gap-2">{more}{primary}</div>}
      </div>
    </header>
  );
}
