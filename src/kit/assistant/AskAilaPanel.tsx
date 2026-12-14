"use client";

import { withTable } from "./tables";
import { History, Plus, Sparkles, Trash2, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { students } from "@/kit/data/sample";
import { useStore } from "@/kit/data/store";
import { useRole } from "@/kit/role/RoleContext";
import { useToast } from "@/kit/ui/Toast";
import { sampleReply, type Scope } from "./answers";
import { useAssistant } from "./AssistantProvider";
import { Composer } from "./Composer";
import { ContextBar } from "./ContextBar";
import { resolveContext } from "./context";
import { MessageList, PromptList } from "./Conversation";
import { HistoryList } from "./HistoryList";
import { suggestedPrompts } from "./prompts";
import { useFocusTrap } from "./useFocusTrap";

const TOOL_BTN = "inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 text-[13px] text-heading hover:border-primary hover:bg-tint";

/** Mounted once by each direction shell (kit/shell/DirectionShell); renders only while open. */
export function AskAilaPanel() {
  const { open } = useAssistant();
  const { role } = useRole();
  // Keyed by role so view, scope and draft state also start fresh when the role changes.
  return open ? <PanelBody key={role} /> : null;
}

/** Matches the AILA dev slide-over: 490px wide at desktop, 280ms ease-out slide. */
const SLIDE_MS = 280;

function PanelBody() {
  const a = useAssistant();
  const { role } = useRole();
  const toast = useToast();
  const pathname = usePathname();
  const contracts = useStore((s) => s.contracts);
  const variations = useStore((s) => s.variations);
  const approvals = useStore((s) => s.approvals);
  const users = useStore((s) => s.users);
  const data = useMemo(() => ({ contracts, variations, approvals, users: role === "Admin" ? users : [] }), [contracts, variations, approvals, users, role]);
  const ctx = useMemo(
    () => resolveContext(pathname, new URLSearchParams(window.location.search), data),
    [pathname, data],
  );

  const [scope, setScope] = useState<Scope>(ctx.kind === "record" ? "record" : "all");
  const [view, setView] = useState<"chat" | "history">("chat");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [shown, setShown] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => setShown(true));
    input.current?.focus();
    return () => cancelAnimationFrame(id);
  }, []);

  const close = useCallback(() => {
    setShown(false);
    setTimeout(a.closePanel, SLIDE_MS);
  }, [a.closePanel]);
  useFocusTrap(panel, true, close);

  const effectiveCtx = scope === "record" ? ctx : { kind: "portfolio" as const };
  const prompts = suggestedPrompts(role, effectiveCtx);
  const contextLabel = scope === "record" && ctx.kind === "record" ? `${ctx.type}: ${ctx.name}` : "Portfolio context";
  const ask = (text: string) => {
    setView("chat");
    a.send(text, () => withTable(sampleReply(text, role, ctx, scope, data), text, data));
  };

  return (
    <div className="fixed inset-0 z-50">
      <div aria-hidden onClick={close}
        className={`absolute inset-0 bg-forest/25 backdrop-blur-[6px] transition-opacity duration-[280ms] motion-reduce:transition-none ${shown ? "opacity-100" : "opacity-0"}`} />
      <div ref={panel} role="dialog" aria-modal="true" aria-labelledby="ask-aila-title"
        className={`absolute inset-y-0 right-0 flex w-full flex-col border-l border-line bg-[color-mix(in_srgb,var(--surface)_55%,var(--bg))] shadow-2xl transition-transform duration-[280ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none sm:w-[490px] ${shown ? "translate-x-0" : "translate-x-full"}`}>
        <header className="flex items-center gap-4 border-b border-line px-6 py-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-tint text-primary" aria-hidden>
            <Sparkles size={18} strokeWidth={1.5} />
          </span>
          <h2 id="ask-aila-title" className="flex-1 text-[24px] font-normal leading-none text-heading" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>Ask AILA</h2>
          <button type="button" onClick={close} aria-label="Close Ask AILA" title="Close (Esc)"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-heading hover:bg-tint">
            <X size={20} strokeWidth={1.75} aria-hidden />
          </button>
        </header>

        <div className="flex items-center gap-3 border-b border-line px-6 py-3">
          <button type="button" className={TOOL_BTN} aria-pressed={view === "history"} onClick={() => setView(view === "history" ? "chat" : "history")}>
            <History size={15} aria-hidden /> History
          </button>
          <button type="button" className={TOOL_BTN} onClick={() => { a.newConversation(); setView("chat"); setConfirmDelete(false); input.current?.focus(); }}>
            <Plus size={15} aria-hidden /> New conversation
          </button>
          <button type="button" onClick={() => setConfirmDelete(true)} disabled={!a.messages.length}
            aria-label="Delete this conversation" title={a.messages.length ? "Delete this conversation" : "Nothing to delete yet"}
            className="ml-auto inline-flex h-10 w-10 items-center justify-center rounded-md text-muted hover:bg-tint hover:text-danger disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-muted">
            <Trash2 size={16} aria-hidden />
          </button>
        </div>

        {confirmDelete && (
          <div role="alertdialog" aria-label="Delete conversation" className="flex flex-wrap items-center gap-3 border-b border-line bg-danger-tint px-6 py-3 text-sm text-heading">
            <span className="flex-1">Delete this conversation? This cannot be undone.</span>
            <button type="button" autoFocus onClick={() => setConfirmDelete(false)} className="h-9 rounded-md border border-line bg-surface px-3">Cancel</button>
            <button type="button" onClick={() => { a.deleteConversation(); setConfirmDelete(false); toast.success("Conversation deleted"); input.current?.focus(); }}
              className="h-9 rounded-md bg-danger px-3 font-semibold text-white">Delete</button>
          </div>
        )}

        <ContextBar ctx={ctx} scope={scope} onScope={setScope} counts={{ students: students.length, contracts: contracts.length }} />

        <div className="min-h-0 flex-1 overflow-y-auto">
          {view === "history" ? (
            <HistoryList items={a.history} onBack={() => setView("chat")} onOpen={(id) => { a.loadConversation(id); setView("chat"); }} />
          ) : a.messages.length || a.typing ? (
            <MessageList messages={a.messages} typing={a.typing} onNavigate={close} />
          ) : (
            <PromptList prompts={prompts} onPick={ask} />
          )}
        </div>

        <Composer inputRef={input} contextLabel={contextLabel} busy={a.typing} onSend={ask} />
      </div>
    </div>
  );
}
