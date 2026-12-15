"use client";
import { useState } from "react";
import { GitCompare, Plus } from "lucide-react";
import { useStore } from "@/kit/data/store";
import { byId, companyName, ukDate } from "@/kit/data/sample";
import { ButtonLink } from "@/kit/ui/Button";
import { ListRow, RowList } from "@/kit/ui/ListRow";
import { PageHeader } from "../_d1/PageHeader";
import { Segmented } from "../_d1/Segmented";
import { Loadable } from "../_d1/Loadable";
import { recordHref, to } from "../_d1/href";

/** Variations: open requests first. Primary action: start a new variation. */
export default function VariationsPage() {
  const variations = useStore((s) => s.variations);
  const contracts = useStore((s) => s.contracts);
  const approvals = useStore((s) => s.approvals);
  const [tab, setTab] = useState<"open" | "all">("open");
  const open = variations.filter((v) => v.status === "Requested");
  const list = tab === "open" ? open : variations;
  const hrefFor = (vId: string, contractId: string) => {
    const a = approvals.find((x) => x.refId === vId && x.status === "Awaiting review");
    return a ? recordHref("approvals", a.id) : recordHref("contracts", contractId);
  };
  return (
    <div className="mx-auto max-w-[920px]">
      <PageHeader title="Variations" description="Changes to contracts that are already signed"
        action={<ButtonLink href={to("variations/new")} icon={Plus}>New variation</ButtonLink>} />
      <div className="mb-4">
        <Segmented label="Filter variations" value={tab} onChange={setTab} options={[{ value: "open", label: "Open", count: open.length }, { value: "all", label: "All", count: variations.length }]} />
      </div>
      <Loadable empty="No variations are open." emptyIcon={GitCompare} isEmpty={!list.length}>
        <RowList label="Variations">
          {list.map((v) => {
            const c = byId(contracts, v.contractId);
            return <ListRow key={v.id} title={`${v.ref}: ${v.change}`} meta={`${c?.ref ?? "Contract"} · ${c ? companyName(c.companyId) : ""} · requested ${ukDate(v.requested)} by ${v.by}`} status={v.status} href={hrefFor(v.id, v.contractId)} />;
          })}
        </RowList>
      </Loadable>
    </div>
  );
}
