import Link from "next/link";
import { history, LAST_VISIT } from "@/kit/data/history";
import { companies, contracts, students, ukDate } from "@/kit/data/sample";
import { d3Href, type Section } from "../links";
import { Redline } from "../ui/Redline";
import { MemoItem, MemoSection } from "./MemoSection";

function record(id: string): { name: string; section: Section } | undefined {
  const s = students.find((x) => x.id === id);
  if (s) return { name: s.name, section: "students" };
  const c = companies.find((x) => x.id === id);
  if (c) return { name: c.name, section: "companies" };
  const k = contracts.find((x) => x.id === id);
  if (k) return { name: k.ref, section: "contracts" };
}

/** What other people changed since the user last looked, newest first, as context links. */
export function Since() {
  const events = history.filter((h) => h.when > LAST_VISIT).sort((a, b) => b.when.localeCompare(a.when)).slice(0, 5);
  return (
    <MemoSection id="d3-since" title="Since you last looked" intro={`You were last here on ${ukDate(LAST_VISIT)}. These are the changes other people made since then.`}>
      {events.map((h) => {
        const r = record(h.recordId);
        return (
          <MemoItem key={h.id}>
            {r && <Link href={d3Href(r.section, h.recordId)} className="font-semibold text-heading underline-offset-4 hover:underline">{r.name}</Link>}
            : {h.who} {h.what.replace(/^./, (c) => c.toLowerCase())}
            {h.from && h.to && <> (<Redline from={h.from} to={h.to} />)</>}. <span className="text-muted">{ukDate(h.when)}</span>
          </MemoItem>
        );
      })}
    </MemoSection>
  );
}
