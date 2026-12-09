"use client";

import { ArrowUp } from "lucide-react";
import { useState, type RefObject } from "react";

const MAX = 500;

type Props = { inputRef: RefObject<HTMLTextAreaElement | null>; contextLabel: string; busy: boolean; onSend: (text: string) => void };

/** Message box: Enter sends, Shift+Enter adds a new line. */
export function Composer({ inputRef, contextLabel, busy, onSend }: Props) {
  const [text, setText] = useState("");
  const canSend = text.trim().length > 0 && !busy;
  const submit = () => {
    if (!canSend) return;
    onSend(text);
    setText("");
  };

  return (
    <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="border-t border-line bg-bg px-6 py-6 sm:px-8">
      <div className="rounded-lg border-[1.5px] border-primary/60 bg-surface p-4 focus-within:border-primary focus-within:shadow-[0_0_0_3px_var(--tint)]">
        <label htmlFor="ask-aila-input" className="sr-only">Ask about your workspace</label>
        <textarea id="ask-aila-input" ref={inputRef} value={text} maxLength={MAX} rows={2}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(); } }}
          placeholder="Ask about your workspace…"
          style={{ outline: "none" }}
          className="block w-full resize-none bg-transparent text-[15px] text-heading placeholder:text-muted" />
        <div className="mt-2 flex items-center justify-between gap-3">
          <p className="flex min-w-0 items-center gap-1.5 text-xs text-primary">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
            <span className="truncate">{contextLabel}</span>
          </p>
          <button type="submit" disabled={!canSend} aria-label="Send message" title={busy ? "AILA is replying" : "Send"}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary text-on-primary hover:bg-primary-hover disabled:cursor-not-allowed disabled:bg-primary/40">
            <ArrowUp size={18} aria-hidden />
          </button>
        </div>
      </div>
    </form>
  );
}
