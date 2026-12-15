"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { MoreHorizontal, type LucideIcon } from "lucide-react";

export type MenuItem = {
  label: string;
  icon?: LucideIcon;
  href?: string;
  onSelect?: () => void;
  danger?: boolean;
  hidden?: boolean;
};

/** Secondary actions live here. Items the user cannot take are omitted (hidden), never greyed. */
export function MoreMenu({ items, label = "More actions", compact = false }: { items: MenuItem[]; label?: string; compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const router = useRouter();
  const visible = items.filter((i) => !i.hidden);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const items = () => Array.from(ref.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
    items()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); trigger.current?.focus(); return; }
      if (e.key === "Tab") { setOpen(false); return; }
      const list = items();
      const i = list.indexOf(document.activeElement as HTMLElement);
      if (e.key === "ArrowDown") { e.preventDefault(); list[(i + 1) % list.length]?.focus(); }
      if (e.key === "ArrowUp") { e.preventDefault(); list[(i - 1 + list.length) % list.length]?.focus(); }
      if (e.key === "Home") { e.preventDefault(); list[0]?.focus(); }
      if (e.key === "End") { e.preventDefault(); list[list.length - 1]?.focus(); }
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, [open]);

  if (visible.length === 0) return null;

  return (
    <div className="relative" ref={ref}>
      <button
        ref={trigger}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={label}
        title={label}
        onClick={(e) => { e.stopPropagation(); setOpen((o) => !o); }}
        className={
          compact
            ? "inline-flex items-center justify-center w-9 h-9 rounded-[6px] text-heading hover:bg-surface-2"
            : "inline-flex items-center gap-2 h-[42px] px-3 rounded-[6px] border border-line bg-surface text-heading font-semibold hover:bg-surface-2"
        }
      >
        <MoreHorizontal size={18} aria-hidden />
        {!compact && <span>More</span>}
      </button>
      {open && (
        <div role="menu" aria-label={label} className="absolute right-0 z-40 mt-1 min-w-[220px] card p-1">
          {visible.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                role="menuitem"
                tabIndex={-1}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen(false);
                  trigger.current?.focus();
                  if (item.href) router.push(item.href);
                  item.onSelect?.();
                }}
                className={`flex w-full items-center gap-3 rounded-[6px] px-3 py-2 text-left text-[14px] hover:bg-surface-2 ${item.danger ? "text-danger" : "text-heading"}`}
              >
                {Icon && <Icon size={16} aria-hidden />}
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
