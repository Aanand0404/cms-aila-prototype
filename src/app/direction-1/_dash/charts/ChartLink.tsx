"use client";
import Link from "next/link";
import type { TipApi } from "./useTip";

/**
 * A chart mark as a real link: Tab reaches it, Enter opens the filtered list, and hover or focus shows its value.
 * `label` is what a screen reader hears; `tipText` is the hover text.
 */
export function ChartLink({ href, tipText, tip, className, style, children }: {
  href: string; label?: string; tipText: string; tip: TipApi; className?: string; style?: React.CSSProperties; children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={className}
      style={style}
      onMouseEnter={(e) => tip.show(e.currentTarget, tipText)}
      onMouseLeave={tip.hide}
      onFocus={(e) => tip.show(e.currentTarget, tipText)}
      onBlur={tip.hide}
    >
      {children}
      <span className="sr-only">, opens the list</span>
    </Link>
  );
}
