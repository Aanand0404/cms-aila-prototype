"use client";
import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export type LoadState = "loading" | "ready" | "empty" | "error";

/**
 * Simulates a fetch from the mock data. Reviewers can force a state with ?state=loading|empty|error,
 * so every state has its own shareable URL. Retry from the error state loads normally.
 */
export function useMockLoad(ms = 700): { state: LoadState; retry: () => void } {
  const params = useSearchParams();
  const forced = params.get("state");
  const [state, setState] = useState<LoadState>("loading");
  // Retry ignores the forced state it was pressed on only; choosing another state forces it again.
  const [retriedFor, setRetriedFor] = useState<string | null>(null);
  const ignoreForced = retriedFor !== null && retriedFor === forced;

  useEffect(() => {
    setState("loading");
    if (forced === "loading" && !ignoreForced) return;
    const t = setTimeout(() => {
      if (!ignoreForced && (forced === "empty" || forced === "error")) setState(forced);
      else setState("ready");
    }, ms);
    return () => clearTimeout(t);
  }, [forced, ms, ignoreForced]);

  const retry = useCallback(() => { setRetriedFor(forced); }, [forced]);
  return { state, retry };
}
