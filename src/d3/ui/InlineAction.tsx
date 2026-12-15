import Link from "next/link";

const cls = "inline-flex items-center rounded-ctl text-copy font-semibold text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary";

/** A quiet action that sits inside a sentence of the briefing: a link or a button, never a solid button. */
export function InlineAction({ href, onClick, children, label }: { href?: string; onClick?: () => void; children: React.ReactNode; label?: string }) {
  if (href) return <Link href={href} className={cls} aria-label={label}>{children}</Link>;
  return <button type="button" onClick={onClick} className={cls} aria-label={label}>{children}</button>;
}
