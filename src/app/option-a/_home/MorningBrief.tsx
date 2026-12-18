"use client";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { A } from "../_components/nav";
import type { BriefLine } from "./data";

/** AILA's written summary. Each line has exactly one action. */
export function MorningBrief({ lines }: { lines: BriefLine[] }) {
  return (
    <section aria-labelledby="brief-h">
      <h2 id="brief-h" className="text-[18px] font-semibold text-heading">Morning brief</h2>
      <p className="mt-0.5 mb-2 flex items-start gap-1.5 text-[13px] text-muted">
        <Sparkles size={14} className="text-primary shrink-0 mt-[3px]" aria-hidden />
        Written by AILA at 07:00 today. Check details before acting.
      </p>
      <ul>
        {lines.map((l) => (
          <li key={l.id} className="py-3 border-t border-line">
            <p className="text-[14px] text-body leading-relaxed">{l.text}</p>
            <Link href={`${A}/${l.href}`} className="mt-2 inline-flex items-center gap-1 h-8 px-2.5 rounded-ctl border border-line text-[13px] font-semibold text-heading hover:bg-surface-2">
              {l.action}<ArrowRight size={14} aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
