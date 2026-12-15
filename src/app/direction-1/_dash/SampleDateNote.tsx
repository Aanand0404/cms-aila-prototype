"use client";
import { useEffect, useState } from "react";
import { FlaskConical } from "lucide-react";
import { TODAY } from "@/kit/data/sample";
import { longDate, realToday } from "./dates";

/** QA-009: the prototype's data is dated 04/12/2026, so say so plainly instead of passing it off as today. */
export function SampleDateNote() {
  const [today, setToday] = useState("");
  useEffect(() => setToday(realToday()), []);
  return (
    <p className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-meta text-muted">
      <FlaskConical size={14} aria-hidden className="shrink-0" />
      <span>
        <strong className="font-semibold text-heading">Sample data</strong>, dated {longDate(TODAY)}.
        {today && today !== TODAY && <> Today is {longDate(today)}.</>}
      </span>
    </p>
  );
}
