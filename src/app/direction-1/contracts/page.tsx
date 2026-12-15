"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FileText, GitCompare, Plus, Send, BellRing, RotateCcw } from "lucide-react";
import { setContract, useStore } from "@/kit/data/store";
import { companyName, daysUntil, gbp, isExpiring, studentName, ukDate } from "@/kit/data/sample";
import { signingFor } from "@/kit/data/cms";
import type { Contract } from "@/kit/data/types";
import { Button, ButtonLink } from "@/kit/ui/Button";
import { ListRow, RowList } from "@/kit/ui/ListRow";
import { useToast } from "@/kit/ui/Toast";
import { Status } from "@/kit/ui/Status";
import { PageHeader, SectionTitle } from "../_d1/PageHeader";
import { ListColumn, SplitView } from "../_d1/SplitView";
import { Facts, MoreDetails } from "../_d1/Facts";
import { Timeline } from "../_d1/Timeline";
import { RecordCard, pick } from "../_d1/RecordCard";
import { Segmented } from "../_d1/Segmented";
import { Loadable } from "../_d1/Loadable";
import { describeContractQuery, hasContractQuery, matchesContract, readContractQuery } from "../_d1/contractQuery";
import { recordHref, to } from "../_d1/href";

/** The one next step for a contract, chosen from its state. */
function NextAction({ c }: { c: Contract }) {
  const { success: toast } = useToast();
  if (c.returned) return <Button icon={RotateCcw} onClick={() => { setContract(c.id, { returned: false }); toast(`${c.ref} resubmitted for approval`); }}>Resubmit</Button>;
  if (c.status === "Draft") return <Button icon={Send} onClick={() => { setContract(c.id, { status: "Issued" }); toast(`${c.ref} issued to ${companyName(c.companyId)}`); }}>Issue contract</Button>;
  if (c.status === "Issued" || c.status === "Pending signatures") return <Button icon={BellRing} onClick={() => toast(`Reminder sent for ${c.ref}`)}>Send signing reminder</Button>;
  if (c.status === "Active" || c.status === "Signed") return <ButtonLink href={to(`variations/new?contract=${c.id}`)} icon={GitCompare}>Request variation</ButtonLink>;
  return <ButtonLink href={to("contracts/new")} icon={Plus}>Start a new contract</ButtonLink>;
}

function ContractRecord({ c }: { c: Contract }) {
  const variations = useStore((x) => x.variations).filter((v) => v.contractId === c.id);
  const signing = signingFor(c);
  const left = daysUntil(c.end);
  return (
    <RecordCard title={c.title} meta={`${c.ref} · ${c.type} · ${companyName(c.companyId)}`} status={c.returned ? "Returned" : c.status} action={<NextAction c={c} />}>
      {isExpiring(c) && (
        <p className="rounded-card bg-warning-tint px-4 py-3 text-copy text-heading">Ends in {left} days, on {ukDate(c.end)}. Request a variation now if the placement continues.</p>
      )}
      <section>
        <Facts facts={[
          { label: "Company", value: <Link className="text-primary hover:underline" href={recordHref("companies", c.companyId)}>{companyName(c.companyId)}</Link> },
          { label: "Student", value: c.studentId ? <Link className="text-primary hover:underline" href={recordHref("students", c.studentId)}>{studentName(c.studentId)}</Link> : "Not linked" },
          { label: "Runs", value: `${ukDate(c.start)} to ${ukDate(c.end)}` },
          { label: "Signatures", value: signing ? `University ${signing.university ? "signed" : "waiting"}, company ${signing.organisation ? "signed" : "waiting"}` : "Not needed yet" },
        ]} />
        <MoreDetails facts={[{ label: "Value", value: gbp(c.value) }, { label: "Owner", value: c.owner }, { label: "Type", value: c.type }]} />
      </section>
      {variations.length > 0 && (
        <section>
          <SectionTitle>Variations</SectionTitle>
          <ul className="divide-y divide-line rounded-card border border-line">
            {variations.map((v) => (
              <li key={v.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                <span className="text-copy text-heading">{v.ref}: {v.change}<span className="block text-meta text-muted">Requested {ukDate(v.requested)} by {v.by}</span></span>
                <Status status={v.status} />
              </li>
            ))}
          </ul>
        </section>
      )}
      <Timeline recordId={c.id} />
    </RecordCard>
  );
}

type Filter = "all" | "expiring" | "returned";

/** Contracts: list and record side by side. The record's next step is the one primary action. */
export default function ContractsPage() {
  const params = useSearchParams();
  const all = useStore((x) => x.contracts);
  const [filter, setFilter] = useState<Filter>(params.get("filter") === "expiring" ? "expiring" : "all");
  const query = useMemo(() => readContractQuery(params), [params]);
  const scoped = useMemo(() => all.filter((c) => matchesContract(c, query)), [all, query]);
  const list = useMemo(() => scoped.filter((c) => (filter === "expiring" ? isExpiring(c) : filter === "returned" ? c.returned : true)), [scoped, filter]);
  const id = params.get("id");
  const selected = pick(list, id) ?? pick(all, id);
  return (
    <div className="mx-auto max-w-page">
      <PageHeader title="Contracts" description={`${all.length} contracts across all companies`}
        action={<ButtonLink variant="secondary" href={to("contracts/new")} icon={Plus}>New contract</ButtonLink>} />
      <Loadable empty="No contracts yet. Start one with New contract." emptyIcon={FileText}>
        <SplitView hasSelection={!!id} backHref={to("contracts")} backLabel="All contracts"
          list={
            <ListColumn filters={<>
              {hasContractQuery(query) && (
                <p className="mb-2 text-meta text-muted" role="status">
                  Filtered: <span className="font-medium text-heading">{describeContractQuery(query)}</span> ({scoped.length}).{" "}
                  <Link href={to("contracts")} className="font-medium text-primary hover:underline">Clear filter</Link>
                </p>
              )}
              <Segmented label="Filter contracts" value={filter} onChange={setFilter} options={[
                { value: "all", label: "All", count: scoped.length },
                { value: "expiring", label: "Ending soon", count: scoped.filter(isExpiring).length },
                { value: "returned", label: "Returned", count: scoped.filter((c) => c.returned).length },
              ]} />
            </>}>
              {list.length === 0 ? <p className="card p-5 text-copy text-muted">Nothing here right now.</p> : (
                <RowList label="Contracts">
                  {list.map((c) => (
                    <ListRow key={c.id} title={c.title} meta={`${c.ref} · ${companyName(c.companyId)}`} aside={isExpiring(c) ? `Ends ${ukDate(c.end)}` : undefined} href={recordHref("contracts", c.id)} selected={selected?.id === c.id} />
                  ))}
                </RowList>
              )}
            </ListColumn>
          }
          detail={selected && <ContractRecord key={selected.id} c={selected} />}
        />
      </Loadable>
    </div>
  );
}
