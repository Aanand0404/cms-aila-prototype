import Link from "next/link";
import { Sparkles } from "lucide-react";
import type { HistoryEvent } from "@/kit/data/history";
import { LAST_VISIT } from "@/kit/data/history";
import { ukDate } from "@/kit/data/sample";
import { Status } from "@/kit/ui/Status";
import { PageHead } from "../shell/PageHead";
import { Redline } from "../ui/Redline";

export type Related = { title: string; items: { id: string; label: string; href?: string; status?: string }[] };

/**
 * A record page reads like a short note: AILA's one-line summary, what changed since your last visit,
 * then details, related records (context links) and the full timeline.
 */
export function RecordLayout({ crumbs, title, sub, action, summary, facts, related, events }: {
  crumbs: { label: string; href?: string }[]; title: string; sub: React.ReactNode; action?: React.ReactNode;
  summary: string; facts: [string, React.ReactNode][]; related: Related[]; events: HistoryEvent[];
}) {
  const changed = events.filter((e) => e.when > LAST_VISIT);
  return (
    <div className="mx-auto max-w-[1040px]">
      <PageHead crumbs={crumbs} title={title} sub={sub} action={action} />
      <p className="mb-8 flex gap-3 rounded-card border border-line bg-tint px-5 py-4 text-copy leading-relaxed text-body">
        <Sparkles size={16} className="mt-0.5 shrink-0 text-primary" aria-hidden />
        <span><span className="font-semibold text-heading">AILA: </span>{summary}</span>
      </p>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-8">
          <section aria-labelledby="d3-changed">
            <h2 id="d3-changed" className="mb-3 text-h3 text-heading">Changed since {ukDate(LAST_VISIT)}</h2>
            {changed.length ? (
              <ul className="card divide-y divide-line">
                {changed.map((e) => (
                  <li key={e.id} className="px-5 py-4 text-copy">
                    <p className="text-body">{e.field ? <><span className="font-semibold text-heading">{e.field}: </span><Redline from={e.from ?? ""} to={e.to ?? ""} /></> : e.what}</p>
                    <p className="mt-1 text-meta text-muted">{e.who}, {ukDate(e.when)}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-copy text-muted">Nothing has changed since your last visit.</p>
            )}
          </section>

          <section aria-labelledby="d3-details">
            <h2 id="d3-details" className="mb-3 text-h3 text-heading">Details</h2>
            <dl className="card grid gap-x-8 gap-y-4 p-5 sm:grid-cols-2">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-meta text-muted">{k}</dt>
                  <dd className="mt-0.5 text-copy text-heading">{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="d3-timeline">
            <h2 id="d3-timeline" className="mb-3 text-h3 text-heading">Timeline</h2>
            {events.length ? (
              <ol className="space-y-4 border-l border-line pl-5">
                {events.map((e) => (
                  <li key={e.id} className="text-copy">
                    <p className="text-body">{e.what}</p>
                    <p className="text-meta text-muted">{e.who}, {ukDate(e.when)}</p>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-copy text-muted">No activity recorded yet.</p>
            )}
          </section>
        </div>

        <aside aria-label="Related records" className="space-y-6">
          {related.map((r) => (
            <section key={r.title} aria-label={r.title}>
              <h2 className="font-sans mb-2 text-meta font-semibold uppercase tracking-wide text-muted"><span className="font-sans font-semibold">{r.title}</span></h2>
              {r.items.length ? (
                <ul className="card divide-y divide-line">
                  {r.items.map((i) => (
                    <li key={i.id}>
                      {i.href ? (
                        <Link href={i.href} className="flex items-center justify-between gap-3 px-4 py-3 text-copy text-heading hover:bg-tint/60">
                          <span className="truncate">{i.label}</span>
                          {i.status && <Status status={i.status} />}
                        </Link>
                      ) : (
                        <div className="flex items-center justify-between gap-3 px-4 py-3 text-copy text-body">
                          <span>{i.label}</span>
                          {i.status && <Status status={i.status} />}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-copy text-muted">None.</p>
              )}
            </section>
          ))}
        </aside>
      </div>
    </div>
  );
}
