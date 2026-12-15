"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronDown, Pencil } from "lucide-react";
import { useStore } from "@/kit/data/store";
import { useMockLoad } from "@/kit/useMockLoad";
import { Button } from "@/kit/ui/Button";
import { Status } from "@/kit/ui/Status";
import { EmptyState, ErrorState, Skeleton } from "@/kit/ui/States";
import { useLocal } from "../../_lib/local";
import { BASE } from "../../_lib/queue";
import { fullRecord, SECTIONS, type Section } from "../../_lib/records";
import { SinceLastVisit } from "./SinceLastVisit";
import { FullDetails } from "./FullDetails";
import { EditPanel } from "./EditPanel";

/** A record page: what changed first, full details only when asked for. */
export function RecordView({ section, id }: { section: Section; id: string }) {
  const { state, retry } = useMockLoad(400);
  const contracts = useStore((s) => s.contracts);
  const edits = useLocal((s) => s.edits[id]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const meta = SECTIONS[section];
  const rec = fullRecord(section, id, contracts, edits);

  return (
    <main id="main" className="mx-auto max-w-[880px] px-6 py-10">
      <Link href={`${BASE}/${section}/`} className="inline-flex items-center gap-1.5 text-copy text-muted hover:text-heading">
        <ArrowLeft size={15} aria-hidden /> All {meta.label.toLowerCase()}
      </Link>

      {state === "loading" && <div className="mt-6 space-y-4" aria-busy="true" aria-label="Loading record"><Skeleton className="h-10 w-2/3" /><Skeleton className="h-48 w-full" /></div>}
      {state === "error" && <div className="mt-6"><ErrorState message="We couldn't load this record." onRetry={retry} /></div>}
      {(state === "empty" || (state === "ready" && !rec)) && (
        <div className="mt-6"><EmptyState message={`We couldn't find that ${meta.singular}. It may have been removed.`} actionLabel={`Back to ${meta.label.toLowerCase()}`} href={`${BASE}/${section}/`} /></div>
      )}

      {state === "ready" && rec && (
        <>
          <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <h1 className="font-display text-h1 text-heading">{rec.item.title}</h1>
              <p className="mt-1 text-copy text-muted">{rec.item.meta}</p>
            </div>
            <Status status={rec.item.status} className="mt-3" />
          </div>

          <div className="mt-8"><SinceLastVisit id={id} /></div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="secondary" icon={ChevronDown} aria-expanded={open} aria-controls="full-details" onClick={() => setOpen((o) => !o)}>
              {open ? "Hide full details" : "Show full details"}
            </Button>
            {rec.editable.length > 0 && <Button variant="ghost" icon={Pencil} onClick={() => setEditing(true)}>Edit {rec.editable[0].label.toLowerCase()}</Button>}
          </div>

          <div id="full-details" hidden={!open} className="mt-6">{open && <FullDetails id={id} record={rec} />}</div>
          {rec.editable.length > 0 && <EditPanel id={id} fields={rec.editable} title={rec.item.title} open={editing} onClose={() => setEditing(false)} />}
        </>
      )}
    </main>
  );
}
