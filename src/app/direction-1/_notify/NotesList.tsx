"use client";
import { useEffect, useState } from "react";
import { CheckCheck } from "lucide-react";
import { Button } from "@/kit/ui/Button";
import { useToast } from "@/kit/ui/Toast";
import { NoteRow } from "./NoteRow";
import { markRead } from "./store";
import type { Note } from "./types";

/** The visible notifications with "select all shown" and "mark selected as read". */
export function NotesList({ notes }: { notes: Note[] }) {
  const { success: toast } = useToast();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const shownKey = notes.map((n) => n.id).join(",");
  // Keep only selections that are still shown after a tab or filter change.
  useEffect(() => { setSelected((s) => new Set([...s].filter((id) => shownKey.split(",").includes(id)))); }, [shownKey]);

  const all = notes.length > 0 && selected.size === notes.length;
  const some = selected.size > 0 && !all;
  const onSelect = (id: string, on: boolean) => setSelected((s) => { const n = new Set(s); if (on) n.add(id); else n.delete(id); return n; });
  const markSelected = () => {
    const ids = [...selected];
    markRead(ids);
    setSelected(new Set());
    toast(`${ids.length} ${ids.length === 1 ? "notification" : "notifications"} marked as read`);
  };

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line py-2.5">
        <label className="inline-flex min-h-[32px] items-center gap-3 text-sm text-body">
          <input type="checkbox" checked={all} ref={(el) => { if (el) el.indeterminate = some; }}
            onChange={(e) => setSelected(e.target.checked ? new Set(notes.map((n) => n.id)) : new Set())}
            className="h-4 w-4 accent-[var(--primary)]" />
          {selected.size ? `${selected.size} selected` : `Select all ${notes.length} shown`}
        </label>
        <Button variant="secondary" icon={CheckCheck} disabled={!selected.size} onClick={markSelected}>Mark selected as read</Button>
      </div>
      <ul aria-label="Notifications" className="divide-y divide-line">
        {notes.map((n) => <NoteRow key={n.id} note={n} selected={selected.has(n.id)} onSelect={onSelect} />)}
      </ul>
    </>
  );
}
