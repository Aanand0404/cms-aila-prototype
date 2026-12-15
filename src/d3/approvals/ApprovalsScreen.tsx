"use client";
import { useSearchParams } from "next/navigation";
import { useStore } from "@/kit/data/store";
import { EmptyState } from "@/kit/ui/States";
import { d3Href } from "../links";
import { ApprovalList } from "./ApprovalList";
import { ApprovalReview } from "./ApprovalReview";

/** /direction-3/approvals/ shows the list; ?id= opens one approval for review. */
export function ApprovalsScreen() {
  const id = useSearchParams().get("id");
  const approval = useStore((s) => s.approvals.find((a) => a.id === id));
  if (!id) return <ApprovalList />;
  if (!approval) return <div className="mx-auto max-w-read"><EmptyState message="We could not find that approval." actionLabel="See all approvals" href={d3Href("approvals")} /></div>;
  return <ApprovalReview key={approval.id} a={approval} />;
}
