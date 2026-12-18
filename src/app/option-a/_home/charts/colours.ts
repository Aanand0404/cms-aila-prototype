import type { Tier } from "@/kit/data/types";

/** Chart colours come only from AILA theme tokens, so light and dark themes both work. Text labels always go with them. */
export const TIER_COLOUR: Record<Tier, string> = {
  Bronze: "var(--warning)",
  Silver: "var(--info-dot)",
  Platinum: "var(--primary)",
};
