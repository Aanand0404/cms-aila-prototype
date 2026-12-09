"use client";
import Link from "next/link";
import { useState } from "react";
import { BellOff } from "lucide-react";
import { useStore, markAllRead } from "@/kit/data/store";
import { Button } from "@/kit/ui/Button";
import { Pill } from "@/kit/ui/Pill";
import { EmptyState } from "@/kit/ui/States";
import { useToast } from "@/kit/ui/Toast";
import { PageHeader } from "../_components/PageHeader";
import { Card, SampleTag, Tabs, useTab } from "../_components/ui";
import { A } from "../_components/nav";

const when = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)} ${iso.slice(11, 16)} UTC`;

export default function Notifications() {
  const all = useStore((s) => s.notifications);
  const tab = useTab(["unread", "read"]);
  const [newest, setNewest] = useState(true);
  const toast = useToast();
  const list = all.filter((n) => (tab === "unread" ? n.unread : !n.unread)).sort((a, b) => (newest ? b.when.localeCompare(a.when) : a.when.localeCompare(b.when)));
  const unread = all.filter((n) => n.unread).length;
  return (
    <>
      <PageHeader title="Notifications" badge={<SampleTag />}
        primary={<Button onClick={() => { markAllRead(); toast.success("All notifications marked as read."); }} disabled={unread === 0}>Mark all as read</Button>} />
      <div className="flex flex-wrap items-center gap-3">
        <Tabs base={`${A}/notifications`} active={tab} tabs={[{ key: "unread", label: "Unread", count: unread }, { key: "read", label: "Read", count: all.length - unread }]} />
        <label className="ml-auto mb-5 text-[13px] text-muted flex items-center gap-2">Sort
          <select value={newest ? "new" : "old"} onChange={(e) => setNewest(e.target.value === "new")} className="h-9 rounded-[6px] border border-line bg-surface px-2 text-heading"><option value="new">Date and time, newest first</option><option value="old">Date and time, oldest first</option></select>
        </label>
      </div>
      <Card>
        {list.length === 0 ? <EmptyState icon={BellOff} message={tab === "unread" ? "You're all caught up." : "No read notifications yet."} actionLabel="Go to the Dashboard" href={A} /> : (
          <ul>{list.map((n) => (
            <li key={n.id} className="border-t border-line first:border-0">
              <Link href={`${A}/${n.href}`} className="flex gap-4 py-3.5 pt-4 hover:bg-surface-2 -mx-2 px-2 rounded">
                <div className="flex-1 min-w-0"><p className="font-semibold text-[14px]">{n.title}</p><p className="text-[13px] text-muted mt-0.5">{n.body}</p><p className="text-[12px] text-muted mt-1">{when(n.when)}</p></div>
                <Pill tone={n.title.toLowerCase().includes("signed") ? "green" : "amber"}>{n.title.toLowerCase().includes("signed") ? "In force" : "Signature"}</Pill>
              </Link>
            </li>
          ))}</ul>
        )}
      </Card>
    </>
  );
}
