// Keeps a selector's result referentially stable between renders (guards against React error #185).
// useSyncExternalStore requires getSnapshot to return the same value while the store is unchanged.
// A selector such as `s => s.contracts.filter(...)` builds a new array on every call, which React
// treats as a store change and re-renders forever. This cache returns the previous result whenever
// the new one is shallow-equal to it, so every selector is safe however it is written.

export function shallowEqual(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a);
  const kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  const ra = a as Record<string, unknown>;
  const rb = b as Record<string, unknown>;
  return ka.every((k) => Object.prototype.hasOwnProperty.call(rb, k) && Object.is(ra[k], rb[k]));
}

type Entry<S, T> = { state: S; select: (s: S) => T; value: T };

/** Returns a getSnapshot function whose result only changes when the selection really changes. */
export function createStableSelector<S, T>() {
  let last: Entry<S, T> | null = null;
  return (state: S, select: (s: S) => T): T => {
    if (last && last.state === state && last.select === select) return last.value;
    const next = select(state);
    const value = last && shallowEqual(last.value, next) ? last.value : next;
    last = { state, select, value };
    return value;
  };
}
