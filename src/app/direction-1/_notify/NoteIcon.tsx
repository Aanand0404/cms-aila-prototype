import { typeMeta, typeWord } from "./format";
import type { NoteType } from "./types";

/** Round type icon; the word label sits next to it in the row, so colour is not the only signal. */
export function NoteIcon({ type, size = 36 }: { type: NoteType; size?: number }) {
  const { icon: Icon, tone } = typeMeta(type);
  return (
    <span className={`inline-flex shrink-0 items-center justify-center rounded-full ${tone}`} style={{ width: size, height: size }} title={typeWord[type]} aria-hidden>
      <Icon size={Math.round(size * 0.45)} />
    </span>
  );
}

/** "Unread" marker: a dot plus the word, for sighted and screen reader users. */
export function UnreadMark() {
  return (
    <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-primary">
      <span className="h-2 w-2 rounded-full bg-primary" aria-hidden /> Unread
    </span>
  );
}
