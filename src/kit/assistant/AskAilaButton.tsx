"use client";

import { Sparkles } from "lucide-react";
import { useAssistant } from "./AssistantProvider";

/** Header trigger for the Ask AILA slide-over. `compact` is the icon-only phone version. */
export function AskAilaButton({ compact = false }: { compact?: boolean }) {
  const { open, openPanel } = useAssistant();
  if (compact) {
    return (
      <button type="button" onClick={openPanel} aria-haspopup="dialog" aria-expanded={open} aria-label="Ask AILA" title="Ask AILA"
        className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-primary hover:bg-tint">
        <Sparkles size={17} aria-hidden />
      </button>
    );
  }
  return (
    <button type="button" onClick={openPanel} aria-haspopup="dialog" aria-expanded={open} title="Ask AILA about this workspace"
      className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-line bg-tint px-3 text-sm font-semibold text-primary hover:border-primary sm:px-3.5">
      <Sparkles size={16} aria-hidden /> <span className="sr-only sm:not-sr-only">Ask AILA</span>
    </button>
  );
}
