"use client";
import { useSearchParams } from "next/navigation";
import { useStore } from "@/kit/data/store";
import { companyName, isExpiring, ukDate } from "@/kit/data/sample";
import { EmptyState } from "@/kit/ui/States";
import { Status } from "@/kit/ui/Status";
import type { Contract } from "@/kit/data/types";
import { d3Href } from "../../links";
import { ListScreen } from "../ListScreen";
import { ContractRecord } from "./ContractRecord";

function ContractList() {
  const rows = useStore((s) => s.contracts);
  return (
    <ListScreen<Contract>
      title="Contracts"
      sub={`${rows.length} contracts, newest first`}
      filters={[
        { id: "all", label: "All", test: () => true },
        { id: "ending", label: "Ending in 60 days", test: isExpiring },
        { id: "signatures", label: "Waiting for signatures", test: (k) => k.status === "Pending signatures" },
      ]}
      rows={rows}
      hrefFor={(k) => d3Href("contracts", k.id)}
      emptyMessage="No contracts match this view."
      columns={[
        { key: "title", header: "Contract", render: (k) => <><span className="block font-semibold text-heading">{k.title}</span><span className="text-meta text-muted">{k.ref}</span></> },
        { key: "company", header: "Company", render: (k) => companyName(k.companyId), hideOnPhone: true },
        { key: "status", header: "Status", render: (k) => <Status status={k.status} /> },
        { key: "end", header: "Ends", render: (k) => ukDate(k.end), hideOnPhone: true },
      ]}
    />
  );
}

/** /direction-3/contracts/ lists contracts; ?id= opens one contract's record. */
export function ContractsScreen() {
  const id = useSearchParams().get("id");
  const contract = useStore((s) => s.contracts.find((k) => k.id === id));
  if (!id) return <ContractList />;
  if (!contract) return <div className="mx-auto max-w-read"><EmptyState message="We could not find that contract." actionLabel="See all contracts" href={d3Href("contracts")} /></div>;
  return <ContractRecord k={contract} />;
}
