"use client";
import { useCallback, useRef, useState } from "react";

type TipState = { text: string; x: number; y: number } | null;
export type TipApi = { show: (el: Element, text: string) => void; hide: () => void };

/** A small hover and focus tooltip, positioned above the mark inside the chart's box. */
export function useTip() {
  const box = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<TipState>(null);
  const show = useCallback((el: Element, text: string) => {
    const b = box.current?.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    if (b) setTip({ text, x: r.left + r.width / 2 - b.left, y: r.top - b.top });
  }, []);
  const hide = useCallback(() => setTip(null), []);
  return { box, tip, api: { show, hide } as TipApi };
}

export function Tip({ tip }: { tip: TipState }) {
  if (!tip) return null;
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute z-10 max-w-[16rem] -translate-x-1/2 -translate-y-full rounded-ctl bg-heading px-2.5 py-1.5 text-meta text-surface shadow-lg"
      style={{ left: tip.x, top: tip.y - 6 }}
    >
      {tip.text}
    </div>
  );
}
