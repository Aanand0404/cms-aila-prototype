import type { Metadata } from "next";
import { D3Shell } from "@/d3/shell/D3Shell";
import { ApprovalsScreen } from "@/d3/approvals/ApprovalsScreen";

export const metadata: Metadata = { title: "Approvals · Direction 3 · CMS" };

export default function Page() {
  return (
    <D3Shell>
      <ApprovalsScreen />
    </D3Shell>
  );
}
