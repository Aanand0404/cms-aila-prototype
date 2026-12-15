import type { Metadata } from "next";
import { D3Shell } from "@/d3/shell/D3Shell";
import { UsersScreen } from "@/d3/users/UsersScreen";

export const metadata: Metadata = { title: "Users · Direction 3 · CMS" };

export default function Page() {
  return (
    <D3Shell>
      <UsersScreen />
    </D3Shell>
  );
}
