"use client";
import { useMemo } from "react";
import { useRole } from "@/kit/role/RoleContext";
import { useStore } from "@/kit/data/store";
import { ActivityFeed } from "./_dash/ActivityFeed";
import { buildAttention } from "./_dash/attention";
import { DashCharts } from "./_dash/DashCharts";
import { ExpiringTable } from "./_dash/ExpiringTable";
import { FilterBar } from "./_dash/FilterBar";
import { backWindow, forwardWindow } from "./_dash/filters";
import { tierDatums } from "./_dash/metrics";
import { NeedsAttention } from "./_dash/NeedsAttention";
import { SampleDateNote } from "./_dash/SampleDateNote";
import { TierStrip } from "./_dash/TierStrip";
import { useDashFilters } from "./_dash/useDashFilters";

/** Direction 1 home: a quiet dashboard. Spacing and thin dividers, no big boxes. */
export default function Dashboard() {
  const { userName, role } = useRole();
  const approvals = useStore((s) => s.approvals);
  const contracts = useStore((s) => s.contracts);
  const variations = useStore((s) => s.variations);
  const { filters, update } = useDashFilters();
  const fwd = useMemo(() => forwardWindow(filters), [filters]);
  const back = useMemo(() => backWindow(filters), [filters]);
  const items = useMemo(() => buildAttention({ approvals, contracts, variations, role, userName, window: fwd }), [approvals, contracts, variations, role, userName, fwd]);
  const summary = `The table and charts show contracts ending in ${fwd.label}${filters.tier === "all" ? "" : `, ${filters.tier} only`}. Approvals cover ${back.label}.`;

  return (
    <div className="mx-auto min-w-0 max-w-[1180px] space-y-8">
      <header>
        <SampleDateNote />
        <h1 className="mt-2 font-display text-h1 text-heading">Good morning, {userName.split(" ")[0]}</h1>
        <p className="mt-1 text-copy text-muted">
          {items.length ? `${items.length} things need your attention, most urgent first.` : "Nothing needs your attention right now."}
        </p>
      </header>
      <TierStrip data={tierDatums(contracts)} />
      <FilterBar filters={filters} update={update} summary={summary} />
      <div className="grid min-w-0 gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <NeedsAttention items={items} filters={filters} />
        <ActivityFeed />
      </div>
      <ExpiringTable contracts={contracts} window={fwd} tier={filters.tier} />
      <DashCharts contracts={contracts} approvals={approvals} items={items} role={role} filters={filters} fwd={fwd} back={back} />
    </div>
  );
}
