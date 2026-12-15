import { Status } from "@/kit/ui/Status";

/** Record header: name, one line of context, one status, and the record's single primary action. */
export function RecordCard({ title, meta, status, action, children }: {
  title: string; meta: string; status?: string; action?: React.ReactNode; children: React.ReactNode;
}) {
  return (
    <article className="card p-6 sm:p-8">
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
        <div className="min-w-0">
          <h2 className="font-display text-h2 text-heading">{title}</h2>
          <p className="mt-1 text-copy text-muted">{meta}</p>
          {status && <div className="mt-3"><Status status={status} /></div>}
        </div>
        {action}
      </header>
      <div className="space-y-9 pt-6">{children}</div>
    </article>
  );
}

/** Pick the record to show: the one in the URL, or the first in the list on desktop. */
export function pick<T extends { id: string }>(items: T[], id: string | null): T | undefined {
  return (id ? items.find((x) => x.id === id) : undefined) ?? items[0];
}
