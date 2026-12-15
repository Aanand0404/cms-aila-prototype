// Regression guards for QA fixes (run by `npm test`).
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
let failed = 0;
const check = (name, ok) => { console.log(`${ok ? "PASS" : "FAIL"}: ${name}`); if (!ok) failed++; };
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const bad = walk("src/d3").filter((p) => p.endsWith(".tsx") && readFileSync(p, "utf8").split("\n").some((l) => /useStore\(\(s\) => s\.\w+\.filter\(/.test(l) && !l.includes(".length")));
check("D3 useStore selectors never return a fresh .filter() array (React #185)", bad.length === 0);
check("Ask AILA hides user records from a SAT", /users:\s*role === "Admin" \? users : \[\]/.test(readFileSync("src/kit/assistant/AskAilaPanel.tsx", "utf8")));
process.exit(failed ? 1 : 0);
