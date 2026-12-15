import type { Metadata } from "next";
import { D1Frame } from "./_d1/Frame";

export const metadata: Metadata = { title: "Direction 1: Calm Inbox · CMS" };

export default function DirectionOneLayout({ children }: { children: React.ReactNode }) {
  return <D1Frame>{children}</D1Frame>;
}
