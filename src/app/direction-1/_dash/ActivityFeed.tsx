"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { history, type HistoryEvent } from "@/kit/data/history";
import { ukDate } from "@/kit/data/sample";
import { recordHref } from "../_d1/href";

const KEY = "cms-d1-activity-open";
const SHOW = 6;
const SECTION = { s: "students", c: "companies", k: "contracts" } as const;

const hrefFor = (e: HistoryEvent) => {
  const section = SECTION[e.recordId[0] as keyof typeof SECTION];
  return section ? recordHref(section, e.recordId) : undefined;
};

/** The latest few changes, newest first. Collapsible, and the choice is remembered. */
export function ActivityFeed() {
  const [open, setOpen] = useState(true);
  useEffect(() => { try { if (localStorage.getItem(KEY) === "0") setOpen(false); } catch { /* ignore */ } }, []);
  const toggle = () => setOpen((v) => { try { localStorage.setItem(KEY, v ? "0" : "1"); } catch { /* ignore */ } return !v; });
  const events = [...history].sort((a, b) => b.when.localeCompare(a.when)).slice(0, SHOW);

  return (
    <section aria-labelledby="activity-title">
      <h2 id="activity-title" className="mb-2">
        <button type="button" aria-expanded={open} aria-controls="activity-list" onClick={toggle}
          className="flex w-full items-center justify-between gap-2 rounded-ctl text-left text-h3 font-semibold text-heading">
          Recent activity
          <ChevronDown size={18} aria-hidden className={`text-muted transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
      </h2>
      <ol id="activity-list" hidden={!open} className="divide-y divide-line border-y border-line">
        {events.map((e) => {
          const href = hrefFor(e);
          const body = (
            <>
              <span className="block text-copy text-body"><span className="font-medium text-heading">{e.who}</span> {e.what.charAt(0).toLowerCase() + e.what.slice(1)}</span>
              <span className="block text-meta text-muted">{ukDate(e.when)}, {e.when.slice(11, 16)} UTC</span>
            </>
          );
          return <li key={e.id}>{href ? <Link href={href} className="block px-1 py-2.5 hover:bg-surface-2">{body}</Link> : <div className="px-1 py-2.5">{body}</div>}</li>;
        })}
      </ol>
    </section>
  );
}
