"use client";
import { useRole } from "@/kit/role/RoleContext";
import { PageHeader } from "../_components/PageHeader";
import { A } from "../_components/nav";
import { attentionItems } from "../_home/data";
import { AttentionRow } from "../_home/NeedsAttention";

/** Full Needs attention list (the home page shows the five most urgent). */
export default function AttentionPage() {
  const { role } = useRole();
  const items = attentionItems(role);
  return (
    <>
      <PageHeader title="Needs attention" subtitle={`${items.length} items, most urgent first. Severity: High is due within 2 days or overdue, Medium within 7 days, Low later.`} crumbs={[{ label: "Dashboard", href: A }, { label: "Needs attention" }]} />
      <ul className="max-w-[880px]">{items.map((i) => <AttentionRow key={i.id} item={i} />)}</ul>
    </>
  );
}
