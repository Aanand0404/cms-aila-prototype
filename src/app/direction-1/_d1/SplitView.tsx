import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/**
 * List on the left, the chosen record on the right (desktop). On a phone only one side shows:
 * the list until a record is chosen, then the record with a back link.
 */
export function SplitView({ list, detail, hasSelection, backHref, backLabel }: {
  list: React.ReactNode; detail: React.ReactNode; hasSelection: boolean; backHref: string; backLabel: string;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(300px,380px)_1fr] lg:items-start">
      <div className={hasSelection ? "hidden lg:block" : ""}>{list}</div>
      <div className={hasSelection ? "" : "hidden lg:block"}>
        {hasSelection && (
          <Link href={backHref} className="mb-4 inline-flex items-center gap-1.5 text-copy text-muted hover:text-heading lg:hidden">
            <ArrowLeft size={15} aria-hidden /> {backLabel}
          </Link>
        )}
        {detail}
      </div>
    </div>
  );
}

/** Scrollable list column for split views; keeps the page calm when lists are long. */
export function ListColumn({ children, filters }: { children: React.ReactNode; filters?: React.ReactNode }) {
  return (
    <div className="lg:sticky lg:top-24">
      {filters && <div className="mb-3">{filters}</div>}
      <div className="lg:max-h-[calc(100vh-200px)] lg:overflow-y-auto rounded-card">{children}</div>
    </div>
  );
}
