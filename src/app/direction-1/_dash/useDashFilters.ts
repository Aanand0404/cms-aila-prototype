"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo } from "react";
import { DEFAULT_FILTERS, parseFilters, serialiseFilters, type DashFilters } from "./filters";

const KEY = "cms-d1-dashboard-filters";

function save(qs: string) {
  try { localStorage.setItem(KEY, qs); } catch { /* storage blocked: the URL still holds the filters */ }
}
function load(): DashFilters | null {
  try { return parseFilters(new URLSearchParams(localStorage.getItem(KEY) ?? "")); } catch { return null; }
}

/**
 * Dashboard filters kept in the URL (?range=&from=&to=&tier=) so views can be shared and bookmarked,
 * and remembered in localStorage so the next visit opens with the last choice.
 */
export function useDashFilters() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const fromUrl = useMemo(() => parseFilters(params), [params]);
  const filters = fromUrl ?? DEFAULT_FILTERS;

  useEffect(() => {
    if (fromUrl) { save(serialiseFilters(fromUrl)); return; }
    const saved = load();
    if (saved) router.replace(`${pathname}?${serialiseFilters(saved)}`, { scroll: false });
  }, [fromUrl, pathname, router]);

  const update = useCallback((next: Partial<DashFilters>) => {
    const qs = serialiseFilters({ ...filters, ...next });
    save(qs);
    router.replace(`${pathname}?${qs}`, { scroll: false });
  }, [filters, pathname, router]);

  return { filters, update };
}
