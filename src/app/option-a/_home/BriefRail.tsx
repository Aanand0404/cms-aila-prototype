"use client";
import type { BriefLine, UpNextTask } from "./data";
import { MorningBrief } from "./MorningBrief";
import { UpNext } from "./UpNext";

/** Right rail in Both (sticky, 360px from 1100px wide); full width in Brief. */
export function BriefRail({ lines, tasks, sticky }: { lines: BriefLine[]; tasks: UpNextTask[]; sticky: boolean }) {
  return (
    <aside aria-label="Your brief" className={`min-w-0 space-y-8 ${sticky ? "min-[1100px]:sticky min-[1100px]:top-6 min-[1100px]:self-start min-[1100px]:border-l min-[1100px]:border-line min-[1100px]:pl-8" : ""}`}>
      <MorningBrief lines={lines} />
      <UpNext tasks={tasks} />
    </aside>
  );
}
