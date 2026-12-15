"use client";
import { Suspense } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Check } from "lucide-react";

const STATES = [
  { id: "", label: "Live" },
  { id: "loading", label: "Loading" },
  { id: "empty", label: "Empty" },
  { id: "error", label: "Error" },
] as const;

/** Sets ?state= for useMockLoad, keeping other params such as ?id=. Same control Option A had. */
function Switch() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const current = params.get("state") ?? "";

  const choose = (id: string) => {
    const next = new URLSearchParams(params.toString());
    if (id) next.set("state", id); else next.delete("state");
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  return (
    <div role="group" aria-labelledby="list-state">
      <p className="px-3 pt-2 text-meta font-semibold uppercase tracking-wider text-muted" id="list-state">List state</p>
      {STATES.map((s) => (
        <button key={s.label} type="button" aria-pressed={current === s.id} onClick={() => choose(s.id)}
          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-heading hover:bg-surface-2">
          <Check size={15} className={current === s.id ? "text-primary" : "invisible"} aria-hidden />
          {s.label}
        </button>
      ))}
    </div>
  );
}

export function ListStateSwitch() {
  return <Suspense fallback={null}><Switch /></Suspense>;
}
