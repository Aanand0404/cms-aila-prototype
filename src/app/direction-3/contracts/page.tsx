import type { Metadata } from "next";
import { D3Shell } from "@/d3/shell/D3Shell";
import { ContractsScreen } from "@/d3/records/contracts/ContractsScreen";

export const metadata: Metadata = { title: "Contracts · Direction 3 · CMS" };

export default function Page() {
  return (
    <D3Shell>
      <ContractsScreen />
    </D3Shell>
  );
}
