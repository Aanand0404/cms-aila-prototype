"use client";
import Link from "next/link";
import { Search } from "lucide-react";
import { DirectionShell } from "@/kit/shell/DirectionShell";
import { PrototypeMenu } from "@/kit/shell/PrototypeMenu";
import { AskAilaButton } from "@/kit/assistant/AskAilaButton";
import { PaletteProvider, usePalette } from "../palette/PaletteContext";
import { CommandPalette } from "../palette/CommandPalette";
import { d3Href } from "../links";

/** The header's search field is the palette trigger: one search, no sidebar. */
function PaletteTrigger() {
  const { show } = usePalette();
  return (
    <button
      type="button"
      onClick={show}
      aria-keyshortcuts="Control+K"
      className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-ctl border border-line bg-bg px-3 text-left text-copy text-muted hover:border-primary/50 sm:max-w-[420px]"
    >
      <Search size={16} aria-hidden className="shrink-0" />
      <span className="truncate">Search or jump to<span className="hidden sm:inline"> a screen</span></span>
      <kbd className="ml-auto hidden rounded-ctl border border-line bg-surface px-1.5 py-0.5 text-meta sm:block">Ctrl K</kbd>
    </button>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-page items-center gap-3 px-4 sm:gap-6 sm:px-6">
        <Link href={d3Href()} className="shrink-0 font-display text-h3 text-heading" aria-label="CMS morning briefing, home">
          CMS
        </Link>
        <PaletteTrigger />
        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
          <AskAilaButton />
          <PrototypeMenu />
        </div>
      </div>
    </header>
  );
}

/** Direction 3 frame: shared DirectionShell (providers, Ask AILA, skip link) plus the palette. */
export function D3Shell({ children }: { children: React.ReactNode }) {
  return (
    <DirectionShell>
      <PaletteProvider>
        <Header />
        <main id="main" className="mx-auto max-w-page px-4 pb-24 pt-8 sm:px-6 sm:pt-12">{children}</main>
        <CommandPalette />
      </PaletteProvider>
    </DirectionShell>
  );
}
