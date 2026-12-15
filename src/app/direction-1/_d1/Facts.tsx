/** A small, quiet set of key facts. Keep to six: everything else lives in "More details". */
export type Fact = { label: string; value: React.ReactNode };

export function Facts({ facts, cols = 2 }: { facts: Fact[]; cols?: 2 | 3 }) {
  return (
    <dl className={`grid gap-x-8 gap-y-4 sm:grid-cols-2 ${cols === 3 ? "xl:grid-cols-3" : ""}`}>
      {facts.map((f) => (
        <div key={f.label} className="min-w-0">
          <dt className="text-meta text-muted">{f.label}</dt>
          <dd className="mt-0.5 text-copy text-heading break-words">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Collapsed extra details: shown only when the user asks for them. */
export function MoreDetails({ facts }: { facts: Fact[] }) {
  return (
    <details className="group mt-5">
      <summary className="cursor-pointer select-none text-copy font-semibold text-primary hover:underline">More details</summary>
      <div className="mt-4"><Facts facts={facts} /></div>
    </details>
  );
}

/** A redline: the old value struck through, the new one in bold. Used for changes everywhere. */
export function Redline({ from, to }: { from?: string; to?: string }) {
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-2">
      {from && <del className="text-muted"><span className="sr-only">Was: </span>{from}</del>}
      {from && to && <span aria-hidden className="text-muted">to</span>}
      {to && <ins className="no-underline font-semibold text-heading"><span className="sr-only">Now: </span>{to}</ins>}
    </span>
  );
}
