/** Small filter switch for lists (two or three options, never more). */
export function Segmented<T extends string>({ label, options, value, onChange }: {
  label: string; options: { value: T; label: string; count?: number }[]; value: T; onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-ctl border border-line bg-surface p-0.5">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={`h-8 rounded-[5px] px-3 text-copy transition-colors ${value === o.value ? "bg-tint font-semibold text-heading" : "text-muted hover:text-heading"}`}
        >
          {o.label}{o.count !== undefined && <span className="ml-1.5 text-meta">{o.count}</span>}
        </button>
      ))}
    </div>
  );
}
