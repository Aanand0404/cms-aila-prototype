import type { LucideIcon } from "lucide-react";
import { Inbox, GitCompareArrows, Newspaper } from "lucide-react";

export type Direction = {
  slug: "direction-1" | "direction-2" | "direction-3";
  href: string;
  number: number;
  name: string;
  kind: "Conventional" | "Unconventional";
  icon: LucideIcon;
  idea: string;
  home: string;
  approvals: string;
  navigation: string;
};

/** The three directions compared on the landing page. Same tokens, components and sample data. */
export const DIRECTIONS: Direction[] = [
  {
    slug: "direction-1", href: "/direction-1/", number: 1, name: "Calm Inbox", kind: "Conventional", icon: Inbox,
    idea: "A task inbox and list and detail split views. Familiar, quiet and complete.",
    home: "Quiet dashboard: tier strip, needs attention, expiring contracts and charts",
    approvals: "Split review: document left, the change and your decision right",
    navigation: "Slim sidebar with five sections",
  },
  {
    slug: "direction-2", href: "/direction-2/", number: 2, name: "Only the Change", kind: "Unconventional", icon: GitCompareArrows,
    idea: "Show only what changed. Approvals are a redline with AILA\u2019s recommendation to confirm or override.",
    home: "A focused queue that empties as you work",
    approvals: "One at a time: the diff, AILA\u2019s pre-assessment, confirm or override",
    navigation: "Top bar; records open on \u201cwhat changed since your last visit\u201d",
  },
  {
    slug: "direction-3", href: "/direction-3/", number: 3, name: "Morning Briefing", kind: "Unconventional", icon: Newspaper,
    idea: "Home is a short memo written by AILA with actions inline. No sidebar at all.",
    home: "A five-line briefing with inline actions",
    approvals: "Opened from the briefing; Ask AILA answers come back as actionable tables",
    navigation: "Ctrl+K command palette, search and context links",
  },
];

export const directionBySlug = (slug: Direction["slug"]) => DIRECTIONS.find((d) => d.slug === slug)!;
