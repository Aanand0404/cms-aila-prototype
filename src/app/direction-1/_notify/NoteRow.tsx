"use client";
import Link from "next/link";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { to } from "../_d1/href";
import { NoteIcon, UnreadMark } from "./NoteIcon";
import { typeWord, when } from "./format";
import { markRead, markUnread } from "./store";
import type { Note } from "./types";

type Props = { note: Note; selected: boolean; onSelect: (id: string, on: boolean) => void };

/** One notification on the full page: select box, type, title, time, the record action and read toggle. */
export function NoteRow({ note, selected, onSelect }: Props) {
  const titleId = `note-${note.id}-title`;
  return (
    <li className={`flex gap-3 py-4 sm:gap-4 ${note.unread ? "" : "opacity-95"}`}>
      <input type="checkbox" checked={selected} onChange={(e) => onSelect(note.id, e.target.checked)} aria-labelledby={titleId}
        className="mt-2.5 h-4 w-4 shrink-0 accent-[var(--primary)]" />
      <NoteIcon type={note.type} />
      <div className="min-w-0 flex-1 break-words">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-muted">
          <span className="font-semibold uppercase tracking-wide">{typeWord[note.type]}</span>
          <span aria-hidden>·</span>
          <time dateTime={note.when}>{when(note.when)}</time>
          {note.unread ? <UnreadMark /> : <span className="sr-only">Read</span>}
        </p>
        <p id={titleId} className={`mt-1 text-[15px] leading-snug text-heading ${note.unread ? "font-semibold" : "font-normal"}`}>{note.title}</p>
        <p className="mt-1 text-sm text-body">{note.body}</p>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
          <Link href={to(note.href)} onClick={() => markRead([note.id])}
            className="relative inline-flex min-h-[32px] items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
            {note.action} <ArrowRight size={14} aria-hidden /><span className="sr-only">: {note.title}</span>
          </Link>
          <button type="button" onClick={() => (note.unread ? markRead : markUnread)([note.id])}
            className="relative inline-flex min-h-[32px] items-center gap-1.5 text-sm text-muted hover:text-heading">
            {note.unread ? <Check size={14} aria-hidden /> : <RotateCcw size={14} aria-hidden />}
            {note.unread ? "Mark as read" : "Mark as unread"}<span className="sr-only">: {note.title}</span>
          </button>
        </div>
      </div>
    </li>
  );
}
