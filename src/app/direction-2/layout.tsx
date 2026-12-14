import { DirectionShell } from "@/kit/shell/DirectionShell";
import { Header } from "./_components/Header";

export const metadata = { title: "Direction 2: Only the Change" };

/** Every Direction 2 screen: the shared shell (providers, Ask AILA, skip link) and one quiet top bar. */
export default function Direction2Layout({ children }: { children: React.ReactNode }) {
  return (
    <DirectionShell>
      <Header />
      {children}
    </DirectionShell>
  );
}
