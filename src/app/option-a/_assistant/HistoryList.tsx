"use client";

import { ArrowLeft, MessageSquare } from "lucide-react";
import type { Conversation } from "./AssistantProvider";

type Props = { items: Conversation[]; onOpen: (id: string) => void; onBack: () => void };

export function HistoryList({ items, onOpen, onBack }: Props) {
  return (
    <section aria-labelledby="ask-aila-history" className="px-6 py-6 sm:px-9">
      <div className="mb-4 flex items-center gap-2">
        <button type="button" onClick={onBack} aria-label="Back to conversation" title="Back to conversation"
          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface text-muted hover:text-heading">
          <ArrowLeft size={16} aria-hidden />
        </button>
        <h3 id="ask-aila-history" className="font-sans text-sm font-semibold text-heading">Conversation history</h3>
      </div>
      {items.length === 0 ? (
        <p className="rounded-md border border-dashed border-line px-4 py-6 text-center text-sm text-muted">No earlier conversations yet.</p>
      ) : (
        <ul className="space-y-2.5">
          {items.map((c) => (
            <li key={c.id}>
              <button type="button" onClick={() => onOpen(c.id)}
                className="flex w-full items-start gap-3 rounded-md border border-line bg-surface px-4 py-3 text-left hover:border-primary hover:bg-tint">
                <MessageSquare size={17} className="mt-0.5 shrink-0 text-muted" aria-hidden />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm text-heading">{c.title}</span>
                  <span className="block text-xs text-muted">{c.when} · {c.messages.length} messages</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
