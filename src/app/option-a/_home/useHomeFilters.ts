"use client";
import { useState } from "react";
import { presetRange, type Range, type RangeKey, type TierFilter } from "./filters";

/** Page-wide tier and date filters shared by the strip, table and both charts. */
export function useHomeFilters(today: string) {
  const [tier, setTier] = useState<TierFilter>("All");
  const [range, setRange] = useState<Range>(() => presetRange("quarter", today));
  return {
    tier, setTier, range,
    setPreset: (k: Exclude<RangeKey, "custom">) => setRange(presetRange(k, today)),
    setCustom: (from: string, to: string) => setRange({ key: "custom", from, to }),
  };
}
