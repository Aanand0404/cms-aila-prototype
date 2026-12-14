"use client";
import { useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { companies, contracts, students } from "../data/sample";

export type SearchHit = { id: string; label: string; kind: "Student" | "Company" | "Contract"; href: string };

/** Builds the searchable index once; each direction passes its own base path (for example "/direction-1"). */
export function searchIndex(base: string): SearchHit[] {
  return [
    ...students.map((s) => ({ id: s.id, label: s.name, kind: "Student" as const, href: `${base}/students/?id=${s.id}` })),
    ...companies.map((c) => ({ id: c.id, label: c.name, kind: "Company" as const, href: `${base}/companies/?id=${c.id}` })),
    ...contracts.map((c) => ({ id: c.id, label: `${c.ref} ${c.title}`, kind: "Contract" as const, href: `${base}/contracts/?id=${c.id}` })),
  ];
}

/**
 * The one search on any screen: students, companies and contracts in a single field (the rejected
 * Option A had a header search plus a second search on every list). ARIA combobox with arrow keys,
 * Enter to open and Esc to clear. Directions 2 and 3 may open the same index from a command palette.
 */
export function GlobalSearch({ base, placeholder = "Search students, companies or contracts" }: { base: string; placeholder?: string }) {
  const router = useRouter();
  const listId = useId();
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const index = useMemo(() => searchIndex(base), [base]);
  const term = q.trim().toLowerCase();
  const hits = term.length < 2 ? [] : index.filter((h) => h.label.toLowerCase().includes(term)).slice(0, 8);
  const open = term.length >= 2;

  const go = (hit?: SearchHit) => { if (!hit) return; setQ(""); router.push(hit.href); };
  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, hits.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === "Enter") { e.preventDefault(); go(hits[active]); }
    else if (e.key === "Escape") setQ("");
  };

  return (
    <div className="relative w-full max-w-[420px]" role="search">
      <label htmlFor={`${listId}-input`} className="sr-only">Search</label>
      <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
      <input
        ref={input}
        id={`${listId}-input`}
        type="search"
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={open && hits[active] ? `${listId}-${hits[active].id}` : undefined}
        value={q}
        maxLength={80}
        onChange={(e) => { setQ(e.target.value); setActive(0); }}
        onKeyDown={onKey}
        placeholder={placeholder}
        className="h-10 w-full rounded-ctl border border-line bg-surface pl-9 pr-3 text-copy text-heading placeholder:text-placeholder focus:border-primary focus:outline-none focus:ring-2 focus:ring-focus"
      />
      {open && (
        <ul id={listId} role="listbox" aria-label="Search results" className="animate-slide-in absolute left-0 right-0 top-12 z-40 max-h-80 overflow-auto rounded-card border border-line bg-surface p-1 shadow-raised">
          {hits.length === 0 && <li className="px-3 py-2 text-copy text-muted" role="option" aria-selected={false} aria-disabled>No matches for &ldquo;{q.trim()}&rdquo;</li>}
          {hits.map((h, i) => (
            <li key={`${h.kind}-${h.id}`} id={`${listId}-${h.id}`} role="option" aria-selected={i === active}
              onMouseDown={(e) => { e.preventDefault(); go(h); }}
              onMouseEnter={() => setActive(i)}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-ctl px-3 py-2 text-copy ${i === active ? "bg-tint text-heading" : "text-body"}`}>
              <span className="truncate">{h.label}</span>
              <span className="shrink-0 text-meta text-muted">{h.kind}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
