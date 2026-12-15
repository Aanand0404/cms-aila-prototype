import type { Metadata } from "next";
import { D3Shell } from "@/d3/shell/D3Shell";
import { ComplianceScreen } from "@/d3/compliance/ComplianceScreen";

export const metadata: Metadata = { title: "Compliance · Direction 3 · CMS" };

export default function Page() {
  return (
    <D3Shell>
      <ComplianceScreen />
    </D3Shell>
  );
}
