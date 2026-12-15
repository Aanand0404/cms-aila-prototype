"use client";
import { useSearchParams } from "next/navigation";
import type { Section } from "../../_lib/records";
import { RecordList } from "./RecordList";
import { RecordView } from "./RecordView";

/** One route per section: the list, or a record when ?id= is present (static export convention). */
export function RecordsScreen({ section }: { section: Section }) {
  const id = useSearchParams().get("id");
  return id ? <RecordView key={id} section={section} id={id} /> : <RecordList section={section} />;
}
