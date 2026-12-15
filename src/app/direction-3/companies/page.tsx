import type { Metadata } from "next";
import { D3Shell } from "@/d3/shell/D3Shell";
import { CompaniesScreen } from "@/d3/records/companies/CompaniesScreen";

export const metadata: Metadata = { title: "Companies · Direction 3 · CMS" };

export default function Page() {
  return (
    <D3Shell>
      <CompaniesScreen />
    </D3Shell>
  );
}
