"use client";

import { Sparkles } from "lucide-react";
import { useAssistant } from "./AssistantProvider";

/** Header trigger for the Ask AILA slide-over. `compact` is the icon-only phone version. */
export function AskAilaButton({ compact = false }: { compact?: boolean }) {
  const { open, openPanel } = useAssistant();
  if (compact) {
    return (
      <button type="button" onClick={openPanel} aria-haspopup="dialog" aria-expanded={open} aria-label="Ask AILA" title="Ask AILA"
        className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-sidebar-border text-sidebar-text hover:bg-sidebar-hover">
        <Sparkles size={17} aria-hidden />
      </button>
    );
  }
  return (
    <button type="button" onClick={openPanel} aria-haspopup="dialog" aria-expanded={open} title="Ask AILA"
      className="inline-flex h-10 items-center gap-2 rounded-md border border-line bg-surface px-3.5 text-sm font-semibold text-heading hover:bg-surface-2">
      <Sparkles size={16} aria-hidden /> Ask AILA
    </button>
  );
}
