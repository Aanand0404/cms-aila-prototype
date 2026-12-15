import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Status } from "./Status";

type Props = {
  /** The one thing the user scans for: a name or a reference. */
  title: string;
  /** One short line of context. Never more than one. */
  meta?: string;
  /** A single status word (shown with a dot). */
  status?: string;
  /** Optional right-aligned fact, e.g. "12 days left". Keep to one. */
  aside?: string;
  href?: string;
  onSelect?: () => void;
  /** Highlights the row in a list and detail split view. */
  selected?: boolean;
};

/**
 * List row: title, one meta line, one status, one optional fact, chevron. Deliberately limited to
 * four pieces of information so rows stay scannable (the rejected Option A cards carried 6 to 8).
 */
export function ListRow({ title, meta, status, aside, href, onSelect, selected = false }: Props) {
  const body = (
    <>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-lead font-semibold text-heading">{title}</span>
        {meta && <span className="mt-0.5 block truncate text-copy text-muted">{meta}</span>}
      </span>
      {status && <Status status={status} className="hidden sm:inline-flex" />}
      {aside && <span className="hidden w-28 text-right text-copy text-muted md:block">{aside}</span>}
      {(href || onSelect) && <ChevronRight size={16} className="shrink-0 text-muted" aria-hidden />}
    </>
  );
  // No link and no handler: a plain row, never an inert button with a chevron.
  if (!href && !onSelect) return <div className="flex w-full items-center gap-4 px-5 py-4">{body}</div>;
  const cls = `flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-surface-2 ${
    selected ? "bg-tint shadow-[inset_3px_0_0_var(--primary)]" : ""
  }`;
  if (href) return <Link href={href} className={cls} aria-current={selected ? "true" : undefined}>{body}</Link>;
  return (
    <button type="button" onClick={onSelect} className={cls} aria-current={selected ? "true" : undefined}>
      {body}
    </button>
  );
}

/** A bordered list of ListRows with hairline dividers. */
export function RowList({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <ul aria-label={label} className="card divide-y divide-line overflow-hidden">
      {Array.isArray(children)
        ? children.map((c, i) => <li key={i}>{c}</li>)
        : <li>{children}</li>}
    </ul>
  );
}
