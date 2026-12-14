"use client";
import { useStore } from "@/kit/data/store";
import { changedSinceLastVisit } from "@/kit/data/history";
import { useMockLoad } from "@/kit/useMockLoad";
import { ListRow, RowList } from "@/kit/ui/ListRow";
import { EmptyState, ErrorState, SkeletonCards } from "@/kit/ui/States";
import { useLocal } from "../../_lib/local";
import { listOf, SECTIONS, type Section } from "../../_lib/records";

/** A list that leads with what changed since the last visit; everything else follows, unchanged. */
export function RecordList({ section }: { section: Section }) {
  const { state, retry } = useMockLoad();
  const contracts = useStore((s) => s.contracts);
  const reviewed = useLocal((s) => s.reviewed);
  const meta = SECTIONS[section];
  const items = state === "empty" ? [] : listOf(section, contracts);
  const count = (id: string) => (reviewed[id] ? 0 : changedSinceLastVisit(id).length);
  const changed = items.filter((i) => count(i.id) > 0);
  const rest = items.filter((i) => count(i.id) === 0);

  return (
    <main id="main" className="mx-auto max-w-[880px] px-6 py-10">
      <h1 className="font-display text-h1 text-heading">{meta.label}</h1>
      <p className="mt-1 text-copy text-muted">Anything changed since your last visit comes first.</p>

      {state === "loading" && <div className="mt-8" aria-busy="true" aria-label={`Loading ${meta.label.toLowerCase()}`}><SkeletonCards count={4} /></div>}
      {state === "error" && <div className="mt-8"><ErrorState message={`We couldn't load ${meta.label.toLowerCase()}.`} onRetry={retry} /></div>}
      {(state === "ready" || state === "empty") && items.length === 0 && (
        <div className="mt-8"><EmptyState message={`No ${meta.label.toLowerCase()} yet. Upload a file to add them.`} actionLabel="Go to upload" href="/direction-2/upload/" /></div>
      )}

      {state === "ready" && items.length > 0 && (
        <div className="mt-8 space-y-10">
          {changed.length > 0 && (
            <section aria-labelledby="changed">
              <h2 id="changed" className="mb-3 text-h3 font-semibold text-heading">Changed since your last visit</h2>
              <RowList label={`Changed ${meta.label.toLowerCase()}`}>
                {changed.map((i) => <ListRow key={i.id} title={i.title} meta={i.meta} status={i.status} aside={`${count(i.id)} ${count(i.id) === 1 ? "change" : "changes"}`} href={i.href} />)}
              </RowList>
            </section>
          )}
          <section aria-labelledby="all">
            <h2 id="all" className="mb-3 text-h3 font-semibold text-heading">{changed.length ? "No changes" : `All ${meta.label.toLowerCase()}`} <span className="font-normal text-muted">({rest.length})</span></h2>
            <RowList label={`${meta.label} with no changes`}>
              {rest.map((i) => <ListRow key={i.id} title={i.title} meta={i.meta} status={i.status} href={i.href} />)}
            </RowList>
          </section>
        </div>
      )}
    </main>
  );
}
