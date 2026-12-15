"use client";
import Link from "next/link";
import { ArrowLeft, Hammer } from "lucide-react";
import { directionBySlug, type Direction } from "../directions";
import { DirectionShell } from "./DirectionShell";
import { PrototypeMenu } from "./PrototypeMenu";
import { GlobalSearch } from "./GlobalSearch";
import { AskAilaButton } from "../assistant/AskAilaButton";

/**
 * Placeholder for a direction until its screens are built. It already uses the shared shell, so the
 * header shows exactly the agreed chrome: one search, Ask AILA, and one discreet prototype menu.
 */
export function StubDirection({ slug }: { slug: Direction["slug"] }) {
  const d = directionBySlug(slug);
  return (
    <DirectionShell>
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex h-16 max-w-page items-center gap-6 px-6">
          <Link href="/" className="flex items-center gap-2 text-copy font-semibold text-heading">
            <ArrowLeft size={16} aria-hidden /> CMS
          </Link>
          <GlobalSearch base={`/${slug}`} />
          <div className="ml-auto flex items-center gap-3">
            <AskAilaButton />
            <PrototypeMenu />
          </div>
        </div>
      </header>
      <main id="main" className="mx-auto max-w-read px-6 py-24 text-center">
        <span className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-card bg-tint text-primary"><d.icon size={22} aria-hidden /></span>
        <p className="text-meta font-semibold uppercase tracking-wider text-muted">Direction {d.number} &middot; {d.kind}</p>
        <h1 className="mt-2 font-display text-h1 text-heading">{d.name}</h1>
        <p className="mt-3 text-lead text-body">{d.idea}</p>
        <p className="mt-10 inline-flex items-center gap-2 text-copy text-muted"><Hammer size={15} aria-hidden /> Screens for this direction are being built on the shared foundation.</p>
      </main>
    </DirectionShell>
  );
}
