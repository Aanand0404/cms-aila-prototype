import type { Metadata } from "next";
import { D3Shell } from "@/d3/shell/D3Shell";
import { StudentsScreen } from "@/d3/records/students/StudentsScreen";

export const metadata: Metadata = { title: "Students · Direction 3 · CMS" };

export default function Page() {
  return (
    <D3Shell>
      <StudentsScreen />
    </D3Shell>
  );
}
