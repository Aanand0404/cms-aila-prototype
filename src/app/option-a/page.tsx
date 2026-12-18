"use client";
import { useMemo } from "react";
import { Plus } from "lucide-react";
import { ButtonLink } from "@/kit/ui/Button";
import { useRole } from "@/kit/role/RoleContext";
import { A } from "./_components/nav";
import { attentionItems, expiringContracts, upNext } from "./_home/data";
import { briefLines } from "./_home/brief";
import { todayIso } from "./_home/dates";
import { useViewMode } from "./_home/useViewMode";
import { useHomeFilters } from "./_home/useHomeFilters";
import { Greeting } from "./_home/Greeting";
import { ViewToggle } from "./_home/ViewToggle";
import { Dashboard } from "./_home/Dashboard";
import { BriefRail } from "./_home/BriefRail";

/** Option A home: Brief, Dashboard or Both (default). Both puts the brief in a sticky 360px right rail from 1100px wide. */
export default function Home() {
  const { role, userName } = useRole();
  const [mode, setMode] = useViewMode();
  const today = useMemo(todayIso, []);
  const contracts = useMemo(() => expiringContracts(today), [today]);
  const attention = useMemo(() => attentionItems(role), [role]);
  const filters = useHomeFilters(today);
  const lines = briefLines(role, contracts, attention, today);
  const tasks = upNext(role);

  const dash = <Dashboard today={today} contracts={contracts} attention={attention} filters={filters} />;
  return (
    <>
      <header className="mb-7 flex flex-wrap items-end gap-x-6 gap-y-4">
        <Greeting name={userName} today={today} count={attention.length} anchor={mode === "brief" ? `${A}/attention` : "#needs-attention"} />
        <div className="flex flex-wrap items-center gap-3">
          <ViewToggle value={mode} onChange={setMode} />
          <ButtonLink icon={Plus} href={`${A}/contracts/new`}>New Contract</ButtonLink>
        </div>
      </header>

      {mode === "dashboard" && dash}
      {mode === "brief" && <div className="max-w-[760px]"><BriefRail lines={lines} tasks={tasks} sticky={false} /></div>}
      {mode === "both" && (
        <div className="grid gap-10 min-[1100px]:grid-cols-[minmax(0,1fr)_360px] min-[1100px]:gap-8">
          {dash}
          <BriefRail lines={lines} tasks={tasks} sticky />
        </div>
      )}
    </>
  );
}
