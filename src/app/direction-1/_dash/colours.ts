import type { Tier } from "@/kit/data/types";

/** Chart colours come only from the AILA theme tokens, so light and dark themes both work. */
export const TIER_COLOUR: Record<Tier, string> = {
  Bronze: "var(--warning)",
  Silver: "var(--info)",
  Platinum: "var(--primary)",
};
export const SERIES_COLOUR = ["var(--info)", "var(--primary)"];
export const BAR_COLOUR = "var(--primary)";
