import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/** Page title, one line of context and the screen's single primary action on the right. */
export function PageHeader({ title, description, action, back }: {
  title: string; description?: string; action?: React.ReactNode; back?: { href: string; label: string };
}) {
  return (
    <div className="mb-8">
      {back && (
        <Link href={back.href} className="mb-3 inline-flex items-center gap-1.5 text-copy text-muted hover:text-heading">
          <ArrowLeft size={15} aria-hidden /> {back.label}
        </Link>
      )}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-display text-h1 text-heading">{title}</h1>
          {description && <p className="mt-1.5 text-copy text-muted">{description}</p>}
        </div>
        {action && <div className="flex items-center gap-2">{action}</div>}
      </div>
    </div>
  );
}

/** Section heading inside a page or record. */
export function SectionTitle({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-baseline justify-between gap-3">
      <h2 className="text-h3 font-semibold text-heading">{children}</h2>
      {aside}
    </div>
  );
}
