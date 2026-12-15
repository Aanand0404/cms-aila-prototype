import type { Metadata } from "next";
import { D3Shell } from "@/d3/shell/D3Shell";
import { UploadScreen } from "@/d3/upload/UploadScreen";

export const metadata: Metadata = { title: "Upload · Direction 3 · CMS" };

export default function Page() {
  return (
    <D3Shell>
      <UploadScreen />
    </D3Shell>
  );
}
