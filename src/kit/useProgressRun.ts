"use client";
import { useEffect, useRef, useState } from "react";

/** Simulates a step-by-step job (e.g. checking 40 documents) so the UI can show a real progress message. */
export function useProgressRun(total: number, stepMs = 90, onDone?: () => void) {
  const [value, setValue] = useState(0);
  const [running, setRunning] = useState(false);
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    if (!running) return;
    if (value >= total) { setRunning(false); done.current?.(); return; }
    const t = setTimeout(() => setValue((v) => v + 1), stepMs);
    return () => clearTimeout(t);
  }, [running, value, total, stepMs]);

  const start = () => { setValue(0); setRunning(true); };
  return { value, running, start };
}
