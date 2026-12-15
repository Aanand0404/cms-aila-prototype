// Regression tests for React error #185 ("Maximum update depth exceeded") from useStore selectors.
// 1. Runtime: the shallow-equal snapshot cache behind useStore keeps results referentially stable.
// 2. Static: no useStore selector in any direction builds a new array or object inline.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";

let failed = 0;
const check = (name, ok) => { console.log(`${ok ? "PASS" : "FAIL"}: ${name}`); if (!ok) failed++; };

// ---- 1. Runtime behaviour of createStableSelector ----
const src = readFileSync("src/kit/data/stableSelect.ts", "utf8");
const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText;
const { createStableSelector, shallowEqual } = await import(`data:text/javascript,${encodeURIComponent(js)}`);

const state = { contracts: [{ id: "k1", companyId: "c2" }, { id: "k2", companyId: "c3" }, { id: "k3", companyId: "c2" }] };
const byCompany = (id) => (s) => s.contracts.filter((k) => k.companyId === id);

{
  const stable = createStableSelector();
  // Simulates successive renders: React passes a fresh selector closure each render.
  const a = stable(state, byCompany("c2"));
  const b = stable(state, byCompany("c2"));
  const c = stable(state, byCompany("c2"));
  check("fresh .filter() selector returns the same array across renders (CompanyRecord pattern)", a === b && b === c && a.length === 2);
}
{
  const stable = createStableSelector();
  const sel = byCompany("c2");
  check("getSnapshot called twice in one render returns the same value", stable(state, sel) === stable(state, sel));
}
{
  const stable = createStableSelector();
  const first = stable(state, byCompany("c2"));
  const next = { ...state, contracts: [...state.contracts, { id: "k4", companyId: "c2" }] };
  const after = stable(next, byCompany("c2"));
  check("a real store change still produces a new result", after !== first && after.length === 3);
}
{
  const stable = createStableSelector();
  const k4 = stable(state, (s) => s.contracts.find((k) => k.id === "k1"));
  const k5 = stable(state, (s) => s.contracts.find((k) => k.id === "k2"));
  check("changing the selected id with the same state returns the new record (ContractsScreen ?id=)", k4.id === "k1" && k5.id === "k2");
}
{
  const stable = createStableSelector();
  const o1 = stable(state, (s) => ({ count: s.contracts.length }));
  const o2 = stable(state, (s) => ({ count: s.contracts.length }));
  check("object literal selector is stable when its fields are equal", o1 === o2);
}
check("shallowEqual: equal arrays", shallowEqual([1, 2], [1, 2]));
check("shallowEqual: different length", !shallowEqual([1, 2], [1]));
check("shallowEqual: array vs object", !shallowEqual([], {}));
check("shallowEqual: nested objects compared by reference", !shallowEqual([{ a: 1 }], [{ a: 1 }]));

// ---- 2. Static guard across all directions and the shared kit ----
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const fresh = /useStore\(\((\w+)\)\s*=>\s*(?:\(?\s*[[{]|\1\.\w+\.(?:filter|map|slice|concat|flatMap|toSorted|toReversed)\()/;
const offenders = [];
for (const file of walk("src").filter((p) => /\.tsx?$/.test(p))) {
  readFileSync(file, "utf8").split("\n").forEach((line, i) => {
    const m = line.match(fresh);
    if (!m) return;
    // Reducing to a primitive inside the selector (e.g. `.filter(...).length`) is stable.
    const rest = line.slice(m.index);
    const call = rest.slice(0, rest.indexOf(");") + 1 || undefined);
    if (/\)\.length\)$/.test(call) || /\.length\)\s*;?$/.test(rest.trim())) return;
    offenders.push(`${file}:${i + 1}`);
  });
}
if (offenders.length) console.log("  Selectors building a new array/object:\n  " + offenders.join("\n  "));
check("no useStore selector in src/ builds a new array or object inline (all directions)", offenders.length === 0);

process.exit(failed ? 1 : 0);
