import { ChevronRight } from "lucide-react";
import type { Approval } from "@/kit/data/types";
import { ChangeText } from "./ChangeText";
import type { ApprovalSummary } from "./summary";

type Props = { a: Approval; s: ApprovalSummary; meta: string; onOpen: (el: HTMLButtonElement) => void };

/** One calm two-line row. A native button, so Enter and Space open the details panel. */
export function ApprovalRow({ a, s, meta, onOpen }: Props) {
  return (
    <li>
      <button type="button" data-approval={a.id} aria-haspopup="dialog" onClick={(e) => onOpen(e.currentTarget)}
        className="group -mx-3 flex w-[calc(100%+1.5rem)] items-center gap-4 rounded-md px-3 py-5 text-left hover:bg-tint/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] font-semibold text-heading">{s.title}</span>
          <span className="mt-1.5 flex flex-wrap items-center gap-x-2 text-[14px] text-body">
            <ChangeText s={s} />
            <span className="text-muted"><span aria-hidden className="hidden sm:inline">· </span>{meta}</span>
          </span>
        </span>
        <ChevronRight size={18} aria-hidden className="shrink-0 text-muted group-hover:text-heading" />
      </button>
    </li>
  );
}
