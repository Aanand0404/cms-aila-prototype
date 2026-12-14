import { historyFor, LAST_VISIT, type HistoryEvent } from "@/kit/data/history";
import { ukDate } from "@/kit/data/sample";
import { Redline } from "./Facts";
import { SectionTitle } from "./PageHeader";

const time = (iso: string) => iso.slice(11, 16);

/** Record timeline, newest first, with a marker where the user last looked. */
export function Timeline({ recordId, extra = [] }: { recordId: string; extra?: { when: string; who: string; what: string }[] }) {
  const events: HistoryEvent[] = [...extra.map((e, i) => ({ ...e, id: `x${i}`, recordId })), ...historyFor(recordId)].sort((a, b) => (a.when < b.when ? 1 : -1));
  const newCount = events.filter((e) => e.when > LAST_VISIT).length;
  let markerShown = false;

  return (
    <section aria-labelledby={`tl-${recordId}`}>
      <SectionTitle aside={newCount > 0 ? <span className="text-meta text-muted">{newCount} new since your last visit</span> : undefined}>
        <span id={`tl-${recordId}`}>Timeline</span>
      </SectionTitle>
      {events.length === 0 ? (
        <p className="text-copy text-muted">No changes recorded yet.</p>
      ) : (
        <ol className="relative ml-1.5 border-l border-line">
          {events.map((e) => {
            const showMarker = !markerShown && e.when <= LAST_VISIT && newCount > 0;
            if (showMarker) markerShown = true;
            const isNew = e.when > LAST_VISIT;
            return (
              <li key={e.id} className="relative pl-5 pb-5 last:pb-0">
                {showMarker && (
                  <p className="-ml-5 mb-4 flex items-center gap-2 text-meta text-muted">
                    <span className="h-px flex-1 bg-line" aria-hidden /> Your last visit, {ukDate(LAST_VISIT)} <span className="h-px w-6 bg-line" aria-hidden />
                  </p>
                )}
                <span aria-hidden className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-surface ${isNew ? "bg-primary" : "bg-line"}`} />
                <p className="text-copy text-heading">
                  {e.what}
                  {isNew && <span className="sr-only"> (new since your last visit)</span>}
                </p>
                {(e.from || e.to) && (
                  <p className="mt-0.5 text-copy"><Redline from={e.from} to={e.to} /></p>
                )}
                <p className="mt-0.5 text-meta text-muted">{e.who} · {ukDate(e.when)} at {time(e.when)} UTC</p>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
