import { historyFor } from "@/kit/data/history";
import { ukDate } from "@/kit/data/sample";
import { ListRow, RowList } from "@/kit/ui/ListRow";
import type { Full } from "../../_lib/records";

/** Everything else about the record: facts, related records and the full history. Shown on demand. */
export function FullDetails({ id, record }: { id: string; record: Full }) {
  const events = historyFor(id);
  return (
    <div className="space-y-10">
      <section aria-labelledby="facts">
        <h2 id="facts" className="mb-3 text-h3 font-semibold text-heading">Details</h2>
        <dl className="grid gap-x-8 rounded-card border border-line bg-surface px-5 sm:grid-cols-2">
          {record.facts.map((f) => (
            <div key={f.label} className="border-b border-line py-3 last:border-0 sm:[&:nth-last-child(2)]:border-0">
              <dt className="text-meta text-muted">{f.label}</dt>
              <dd className="mt-0.5 break-words text-copy text-heading">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {record.related.filter((r) => r.items.length).map((r) => (
        <section key={r.label} aria-label={r.label}>
          <h2 className="mb-3 text-h3 font-semibold text-heading">{r.label} <span className="font-normal text-muted">({r.items.length})</span></h2>
          <RowList label={r.label}>
            {r.items.map((i) => <ListRow key={i.id} title={i.title} meta={i.meta} status={i.status} href={i.href || undefined} />)}
          </RowList>
        </section>
      ))}

      <section aria-labelledby="history">
        <h2 id="history" className="mb-3 text-h3 font-semibold text-heading">Full history</h2>
        {events.length ? (
          <ol className="space-y-4 border-l border-line pl-5">
            {events.map((h) => (
              <li key={h.id}>
                <p className="text-copy text-heading">{h.what}{h.field && h.from && h.to ? `: ${h.field} ${h.from} to ${h.to}` : ""}</p>
                <p className="text-meta text-muted">{h.who} · {ukDate(h.when.slice(0, 10))}</p>
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-copy text-muted">No recorded changes yet.</p>
        )}
      </section>
    </div>
  );
}
