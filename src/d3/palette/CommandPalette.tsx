"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { useRole } from "@/kit/role/RoleContext";
import { useStore } from "@/kit/data/store";
import { useAssistant } from "@/kit/assistant/AssistantProvider";
import { approvalDetail } from "@/kit/data/cms";
import { buildCommands, type Command, type Group } from "./commands";
import { usePalette } from "./PaletteContext";

const GROUPS: Group[] = ["Records", "Go to", "Actions", "Waiting on you"];

/**
 * Ctrl+K command palette: the only navigation in Direction 3. A combobox with a listbox of grouped
 * options, driven entirely from the keyboard (arrows, Home, End, Enter, Esc). Tab stays in the input.
 */
export function CommandPalette() {
  const { open, hide } = usePalette();
  const { isAdmin } = useRole();
  const router = useRouter();
  const { openPanel } = useAssistant();
  const approvals = useStore((s) => s.approvals);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);

  const waiting = useMemo(
    () => approvals.filter((a) => a.status === "Awaiting review" && !approvalDetail[a.id]?.higher).sort((a, b) => a.due.localeCompare(b.due)),
    [approvals],
  );
  const commands = useMemo(() => buildCommands(query, isAdmin, waiting), [query, isAdmin, waiting]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      requestAnimationFrame(() => input.current?.focus());
    }
  }, [open]);
  useEffect(() => setActive(0), [query]);

  if (!open) return null;

  const run = (c?: Command) => {
    if (!c) return;
    hide();
    if (c.action === "ask") openPanel();
    else if (c.href) router.push(c.href);
  };

  const onKey = (e: React.KeyboardEvent) => {
    const last = commands.length - 1;
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((i) => (i >= last ? 0 : i + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((i) => (i <= 0 ? last : i - 1)); }
    else if (e.key === "Home") { e.preventDefault(); setActive(0); }
    else if (e.key === "End") { e.preventDefault(); setActive(last); }
    else if (e.key === "Enter") { e.preventDefault(); run(commands[active]); }
    else if (e.key === "Escape") { e.preventDefault(); hide(); }
    else if (e.key === "Tab") e.preventDefault();
  };

  const activeId = commands[active] ? `d3-cmd-${commands[active].id}` : undefined;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-forest/30 px-3 pt-[12vh]" onMouseDown={hide}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="w-full max-w-[640px] overflow-hidden rounded-panel border border-line bg-surface shadow-raised"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b-2 border-line px-4 focus-within:border-primary">
          <Search size={18} className="shrink-0 text-muted" aria-hidden />
          <input
            ref={input}
            role="combobox"
            aria-expanded="true"
            aria-controls="d3-cmd-list"
            aria-autocomplete="list"
            aria-activedescendant={activeId}
            aria-label="Search records or jump to a screen"
            placeholder="Search records or jump to a screen"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKey}
            maxLength={80}
            style={{ outline: "none" }}
            className="h-14 w-full bg-transparent text-lead text-heading placeholder:text-muted focus:outline-none focus-visible:outline-none"
          />
          <kbd className="hidden rounded-ctl border border-line px-1.5 py-0.5 text-meta text-muted sm:block">Esc</kbd>
        </div>

        <div id="d3-cmd-list" role="listbox" aria-label="Results" className="max-h-[52vh] overflow-y-auto p-2">
          {commands.length === 0 && <p className="px-3 py-6 text-center text-copy text-muted">Nothing matches “{query}”. Try a name, a reference or a screen.</p>}
          {GROUPS.map((g) => {
            const items = commands.filter((c) => c.group === g);
            if (!items.length) return null;
            return (
              <div key={g} role="group" aria-labelledby={`d3-grp-${g.replace(/\s/g, "")}`} className="mb-1">
                <div id={`d3-grp-${g.replace(/\s/g, "")}`} role="presentation" className="px-3 pb-1 pt-2 text-meta font-semibold uppercase tracking-wide text-muted">{g}</div>
                {items.map((c) => {
                  const i = commands.indexOf(c);
                  const Icon = c.icon;
                  return (
                    <div
                      key={c.id}
                      id={`d3-cmd-${c.id}`}
                      role="option"
                      aria-selected={i === active}
                      onMouseMove={() => setActive(i)}
                      onClick={() => run(c)}
                      className={`flex cursor-pointer items-center gap-3 rounded-ctl px-3 py-2.5 text-copy ${i === active ? "bg-tint text-heading" : "text-body"}`}
                    >
                      <Icon size={16} className="shrink-0 text-muted" aria-hidden />
                      <span className="truncate font-medium">{c.label}</span>
                      {c.hint && <span className="ml-auto shrink-0 truncate text-meta text-muted">{c.hint}</span>}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        <p className="hidden gap-4 border-t border-line px-4 py-2 text-meta text-muted sm:flex">
          <span><kbd className="font-sans">Up</kbd> and <kbd className="font-sans">Down</kbd> to move</span>
          <span><kbd className="font-sans">Enter</kbd> to open</span>
          <span><kbd className="font-sans">Esc</kbd> to close</span>
        </p>
      </div>
    </div>
  );
}
