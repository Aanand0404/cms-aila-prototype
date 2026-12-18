"use client";
import { useCallback, useSyncExternalStore } from "react";

export type ViewMode = "brief" | "dashboard" | "both";
export const VIEW_MODES: { key: ViewMode; label: string }[] = [
  { key: "brief", label: "Brief" },
  { key: "dashboard", label: "Dashboard" },
  { key: "both", label: "Both" },
];

const KEY = "cms-option-a-home-view";
const EVENT = "cms-home-view-change";
const DEFAULT: ViewMode = "both";

function read(): ViewMode {
  try {
    const v = window.localStorage.getItem(KEY);
    return v === "brief" || v === "dashboard" || v === "both" ? v : DEFAULT;
  } catch {
    return DEFAULT;
  }
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => { window.removeEventListener(EVENT, cb); window.removeEventListener("storage", cb); };
}

/** Home view choice, saved in localStorage. Defaults to Both. */
export function useViewMode(): [ViewMode, (m: ViewMode) => void] {
  const mode = useSyncExternalStore(subscribe, read, () => DEFAULT);
  const set = useCallback((m: ViewMode) => {
    try { window.localStorage.setItem(KEY, m); } catch { /* storage blocked: the choice lasts for this page only */ }
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return [mode, set];
}
