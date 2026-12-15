import type { Metadata } from "next";
import { D3Shell } from "@/d3/shell/D3Shell";
import { Briefing } from "@/d3/home/Briefing";

export const metadata: Metadata = { title: "Morning briefing · Direction 3 · CMS" };

export default function Direction3Home() {
  return (
    <D3Shell>
      <Briefing />
    </D3Shell>
  );
}
