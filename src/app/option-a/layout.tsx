import { Suspense } from "react";
import { Providers } from "@/kit/Providers";
import { Shell } from "./_components/Shell";

export const metadata = { title: "Option A: AILA Classic (sample data)" };

export default function OptionALayout({ children }: { children: React.ReactNode }) {
  return (
    <Providers>
      <Suspense>
        <Shell>{children}</Shell>
      </Suspense>
    </Providers>
  );
}
