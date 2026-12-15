"use client";
import { useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

/** Read and replace one URL query value, so tabs, filters and preview states have shareable links. */
export function useQuery() {
  const params = useSearchParams();
  const router = useRouter();
  const path = usePathname();
  const set = useCallback((key: string, value: string | null) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value); else next.delete(key);
    const q = next.toString();
    router.replace(q ? `${path}?${q}` : path, { scroll: false });
  }, [params, router, path]);
  return { get: (key: string) => params.get(key), set };
}
