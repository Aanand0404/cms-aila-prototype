"use client";
import { useEffect, useRef, useState } from "react";
import { Undo2 } from "lucide-react";
import { useStore, setApprovalStatus } from "@/kit/data/store";
import { useMockLoad } from "@/kit/useMockLoad";
import { useToast } from "@/kit/ui/Toast";
import { Button } from "@/kit/ui/Button";
import { Skeleton, ErrorState } from "@/kit/ui/States";
import { decidedOf, queueOf, waitingHigher } from "../../_lib/queue";
import { DecisionCard, type Decision } from "./DecisionCard";
import { QueueClear } from "./QueueClear";

/** Focused queue: one approval at a time, most urgent first; it empties as decisions are made. */
export function ApprovalsScreen() {
  const { state, retry } = useMockLoad();
  const toast = useToast();
  const all = useStore((s) => s.approvals);
  const [skipped, setSkipped] = useState<string[]>([]);
  const [undoStack, setUndoStack] = useState<string[]>([]);
  const cardRef = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  const queue = queueOf(all);
  const ordered = [...queue.filter((a) => !skipped.includes(a.id)), ...skipped.map((id) => queue.find((a) => a.id === id)).filter((a) => !!a)];
  const decided = decidedOf(all);
  const total = queue.length + decided.length;
  const current = ordered[0];
  const higher = waitingHigher(all).length;

  useEffect(() => {
    if (moved.current) cardRef.current?.focus();
    moved.current = false;
  }, [current?.id]);

  const decide = (d: Decision) => {
    if (!current) return;
    setApprovalStatus(current.id, d.status);
    setUndoStack((s) => [...s, current.id]);
    setSkipped((s) => s.filter((id) => id !== current.id));
    moved.current = true;
    const verb = d.status === "Approved" ? "Approved" : "Returned";
    toast.success(`${verb}: ${current.title}.${d.overridden ? " Your override reason is saved." : ""}`);
  };
  const skip = () => { if (current) { moved.current = true; setSkipped((s) => [...s.filter((id) => id !== current.id), current.id]); } };
  const undo = () => {
    const id = undoStack[undoStack.length - 1];
    if (!id) return;
    setApprovalStatus(id, "Awaiting review");
    setUndoStack((s) => s.slice(0, -1));
    toast.success("Decision undone. The item is back in your queue.");
  };

  const forcedEmpty = state === "empty";
  return (
    <main id="main" className="mx-auto max-w-[880px] px-6 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-h1 text-heading">Approvals</h1>
          <p className="mt-1 text-copy text-muted">One decision at a time, showing only what changed.</p>
        </div>
        {undoStack.length > 0 && state === "ready" && <Button variant="ghost" icon={Undo2} onClick={undo}>Undo last decision</Button>}
      </div>

      {state === "loading" && <div className="mt-8 space-y-4" aria-busy="true" aria-label="Loading approvals"><Skeleton className="h-2 w-full" /><Skeleton className="h-80 w-full" /></div>}
      {state === "error" && <div className="mt-8"><ErrorState message="We couldn't load your approvals." onRetry={retry} /></div>}

      {state === "ready" && total > 0 && (
        <div className="mt-8">
          <div className="flex items-center justify-between text-copy">
            <span className="font-semibold text-heading">{current ? `${queue.length} left` : "All done"}</span>
            <span className="text-muted">{decided.length} of {total} decided</span>
          </div>
          <div role="progressbar" aria-label="Decisions made" aria-valuemin={0} aria-valuemax={total} aria-valuenow={decided.length} className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2">
            <div className="h-full rounded-full bg-primary transition-[width] duration-500" style={{ width: `${(decided.length / total) * 100}%` }} />
          </div>
        </div>
      )}

      {(state === "ready" || forcedEmpty) && (
        <div className="mt-6">
          {current && !forcedEmpty ? (
            <>
              <div ref={cardRef} tabIndex={-1} className="rounded-panel outline-none focus-visible:ring-2 focus-visible:ring-focus" key={current.id}>
                <DecisionCard approval={current} onDecide={decide} onSkip={ordered.length > 1 ? skip : undefined} />
              </div>
              {ordered[1] && <p className="mt-4 text-copy text-muted">Up next: {ordered[1].title}</p>}
            </>
          ) : (
            <QueueClear decided={forcedEmpty ? [] : decided} higher={higher} />
          )}
        </div>
      )}
    </main>
  );
}
