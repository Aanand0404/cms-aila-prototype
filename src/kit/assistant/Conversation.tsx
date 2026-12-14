"use client";

import { ReplyTableView } from "./ReplyTableView";
import Link from "next/link";
import { ArrowRight, ChevronRight, Sparkles } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Message } from "./AssistantProvider";
import type { Prompt } from "./prompts";

export function PromptList({ prompts, onPick }: { prompts: Prompt[]; onPick: (text: string) => void }) {
  return (
    <section aria-labelledby="ask-aila-prompts" className="px-6 pt-6">
      <h3 id="ask-aila-prompts" className="mb-3 font-sans text-[13px] font-normal text-muted">Suggested prompts</h3>
      <ul className="space-y-2.5">
        {prompts.map(({ text, icon: Icon }) => (
          <li key={text}>
            <button type="button" onClick={() => onPick(text)}
              className="flex min-h-[46px] w-full items-center gap-3 rounded-md border border-line bg-surface px-4 text-left text-[13px] text-heading hover:border-primary hover:bg-tint">
              <Icon size={16} className="shrink-0 text-muted" aria-hidden />
              <span className="flex-1">{text}</span>
              <ChevronRight size={15} className="shrink-0 text-muted" aria-hidden />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Avatar() {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-line bg-tint text-primary" aria-hidden>
      <Sparkles size={15} />
    </span>
  );
}

export function TypingLoader() {
  return (
    <div className="flex items-start gap-3" role="status" aria-label="AILA is typing">
      <Avatar />
      <div className="flex h-10 items-center gap-1.5 rounded-lg border border-line bg-surface px-4">
        {[0, 150, 300].map((d) => (
          <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-primary/70 motion-reduce:animate-none" style={{ animationDelay: `${d}ms` }} />
        ))}
      </div>
    </div>
  );
}

export function MessageList({ messages, typing, onNavigate }: { messages: Message[]; typing: boolean; onNavigate: () => void }) {
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Block body on purpose: newer browsers return a Promise from scrollIntoView, which must not leak out as a clean-up.
    end.current?.scrollIntoView({ block: "end" });
  }, [messages.length, typing]);

  return (
    <div className="space-y-5 px-6 py-6" aria-live="polite">
      {messages.map((m) =>
        m.from === "user" ? (
          <div key={m.id} className="flex justify-end">
            <p className="max-w-[85%] rounded-lg bg-primary px-3.5 py-2 text-[13px] text-on-primary">{m.text}</p>
          </div>
        ) : (
          <div key={m.id} className="flex items-start gap-3">
            <Avatar />
            <div className="max-w-[85%] rounded-lg border border-line bg-surface px-3.5 py-2.5 text-[13px] text-body">
              <p className="mb-1.5 flex items-center gap-2 text-xs font-semibold text-heading">
                AILA <span className="rounded bg-warning-tint px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-warning">Sample reply</span>
              </p>
              <p className="leading-relaxed">{m.text}</p>
              {m.table && <ReplyTableView table={m.table} onNavigate={onNavigate} />}
              {m.link && (
                <Link href={m.link.href} onClick={onNavigate} className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-primary hover:underline">
                  {m.link.label} <ArrowRight size={14} aria-hidden />
                </Link>
              )}
            </div>
          </div>
        ),
      )}
      {typing && <TypingLoader />}
      <div ref={end} />
    </div>
  );
}
