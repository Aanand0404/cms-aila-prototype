"use client";
import type { Approval, Contract } from "@/kit/data/types";
import type { Role } from "@/kit/role/RoleContext";
import type { AttentionItem } from "./attention";
import type { DashFilters, Window } from "./filters";
import { approvalSeries, attentionDatums, expiryDatums, tierDatums, type Datum } from "./metrics";
import { BarList } from "./charts/BarList";
import { ChartFrame } from "./charts/ChartFrame";
import { ColumnChart } from "./charts/ColumnChart";
import { LineChart } from "./charts/LineChart";
import { TierDonut } from "./charts/TierDonut";

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const rows = (data: Datum[]) => data.map((d) => [{ text: d.label, href: d.href }, d.value]);

type Props = { contracts: Contract[]; approvals: Approval[]; items: AttentionItem[]; role: Role; filters: DashFilters; fwd: Window; back: Window };

/** The four charts, all driven by the one filter bar (range and tier). */
export function DashCharts({ contracts, approvals, items, role, filters, fwd, back }: Props) {
  const tier = filters.tier;
  const tierText = tier === "all" ? "" : `, ${tier} only`;
  const tiers = tierDatums(contracts);
  const expiry = expiryDatums(contracts, fwd, tier);
  const lines = approvalSeries(approvals, back, tier);
  const attention = attentionDatums(items, role, filters);

  return (
    <section aria-labelledby="trends-title">
      <h2 id="trends-title" className="text-h3 font-semibold text-heading">Trends</h2>
      <div className="grid gap-x-12 lg:grid-cols-2 [&>*]:border-b [&>*]:border-line">
        <ChartFrame title="Contracts by tier" caption={`Current contracts (not completed or withdrawn). ${tier === "all" ? "Pick a tier to highlight it." : `${tier} is highlighted.`}`}
          table={{ columns: ["Tier", "Contracts"], rows: rows(tiers) }}>
          <TierDonut data={tiers} selected={tier} />
        </ChartFrame>
        <ChartFrame title={`Contracts expiring by ${fwd.unit}`} caption={`Active or signed contracts ending in ${fwd.label}${tierText}.`}
          table={{ columns: [fwd.unit === "month" ? "Month" : "Week", "Contracts ending"], rows: rows(expiry) }}>
          <ColumnChart data={expiry} unit={fwd.unit} describe={(d) => `${d.label}: ${plural(d.value, "contract")} ending`} />
        </ChartFrame>
        <ChartFrame title="Approvals submitted vs approved" caption={`Over ${back.label}, by ${back.unit}${tierText}.`}
          table={{ columns: [back.unit === "day" ? "Day" : back.unit === "week" ? "Week" : "Month", "Submitted", "Approved"],
            rows: lines[0].data.map((d, i) => [d.label, { text: d.value, href: d.href }, { text: lines[1].data[i].value, href: lines[1].data[i].href }]) }}>
          <LineChart series={lines} describe={(s, d) => `${d.label}: ${plural(d.value, "approval")} ${s.name.toLowerCase()}`} />
        </ChartFrame>
        <ChartFrame title="Needs attention by type" caption={`Every open item for your role${tierText}; expiring contracts use the selected range.`}
          table={{ columns: ["Type", "Items"], rows: rows(attention) }}>
          <BarList data={attention} describe={(d) => `${d.label}: ${plural(d.value, "item")}`} />
        </ChartFrame>
      </div>
    </section>
  );
}
