/** One titled part of the briefing memo. Items are a plain ordered list so the memo reads top to bottom. */
export function MemoSection({ id, title, intro, children }: { id: string; title: string; intro: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-line pt-8">
      <h2 id={id} className="font-sans text-meta font-semibold uppercase tracking-wide text-muted"><span className="font-sans font-semibold">{title}</span></h2>
      <p className="mt-3 text-lead leading-relaxed text-body">{intro}</p>
      {children && <ul className="mt-4 space-y-4">{children}</ul>}
    </section>
  );
}

/** A single memo line: a sentence, then its inline actions on the same line where space allows. */
export function MemoItem({ children, actions, done }: { children: React.ReactNode; actions?: React.ReactNode; done?: React.ReactNode }) {
  return (
    <li className="flex flex-col gap-1.5 border-l-2 border-line pl-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
      <p className="min-w-0 flex-1 text-copy leading-relaxed text-body">{children}</p>
      <div className="flex shrink-0 items-center gap-4">{done ?? actions}</div>
    </li>
  );
}
