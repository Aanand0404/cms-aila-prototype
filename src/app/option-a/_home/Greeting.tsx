"use client";
import Link from "next/link";
import { ukDate } from "@/kit/data/sample";
import { longDate } from "./dates";

const partOfDay = () => { const h = new Date().getHours(); return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"; };

/** "Good morning, Ellie", today's date in UK format and how many things need the user. */
export function Greeting({ name, today, count, anchor }: { name: string; today: string; count: number; anchor: string }) {
  return (
    <div className="min-w-0 flex-1">
      <h1 className="text-[24px] md:text-[28px] font-bold leading-tight">{partOfDay()}, {name.split(" ")[0]}</h1>
      <p className="mt-1 text-[14px] text-muted">
        <time dateTime={today}>{longDate(today)} ({ukDate(today)})</time>
        <span aria-hidden> · </span>
        <Link href={anchor} className="font-semibold text-primary hover:underline">{count} things need you</Link>
      </p>
    </div>
  );
}
