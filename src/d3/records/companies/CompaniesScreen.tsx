"use client";
import { useSearchParams } from "next/navigation";
import { companyCounts } from "@/kit/data/cms";
import { EmptyState } from "@/kit/ui/States";
import { Status } from "@/kit/ui/Status";
import type { Company } from "@/kit/data/types";
import { d3Href } from "../../links";
import { useCompanies } from "../edits";
import { ListScreen } from "../ListScreen";
import { CompanyRecord } from "./CompanyRecord";

function CompanyList() {
  const rows = useCompanies();
  return (
    <ListScreen<Company>
      title="Companies"
      sub={`${rows.length} partner companies`}
      filters={[
        { id: "all", label: "All", test: () => true },
        { id: "attention", label: "Compliance gaps", test: (c) => c.compliance !== "Compliant" },
      ]}
      rows={rows}
      hrefFor={(c) => d3Href("companies", c.id)}
      emptyMessage="No companies match this view."
      columns={[
        { key: "name", header: "Company", render: (c) => <span className="font-semibold text-heading">{c.name}</span> },
        { key: "sector", header: "Sector", render: (c) => c.sector, hideOnPhone: true },
        { key: "students", header: "Students", render: (c) => companyCounts(c.id).students, hideOnPhone: true },
        { key: "compliance", header: "Compliance", render: (c) => <Status status={c.compliance} /> },
      ]}
    />
  );
}

/** /direction-3/companies/ lists companies; ?id= opens one company's record. */
export function CompaniesScreen() {
  const id = useSearchParams().get("id");
  const company = useCompanies().find((c) => c.id === id);
  if (!id) return <CompanyList />;
  if (!company) return <div className="mx-auto max-w-read"><EmptyState message="We could not find that company." actionLabel="See all companies" href={d3Href("companies")} /></div>;
  return <CompanyRecord c={company} />;
}
