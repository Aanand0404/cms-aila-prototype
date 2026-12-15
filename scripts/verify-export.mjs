// Checks the static export in out/ is host-agnostic. Run after `npm run build`: npm test
import { existsSync, readFileSync } from "node:fs";
const must = ["index.html", "404.html", "_redirects", "foundation/index.html",
  "direction-1/index.html", "direction-2/index.html", "direction-3/index.html"];
let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? "PASS" : "FAIL"} ${msg}`); if (!ok) failed++; };
for (const f of must) check(existsSync(`out/${f}`), `out/${f} exists`);
const idx = existsSync("out/index.html") ? readFileSync("out/index.html", "utf8") : "";
for (const n of [1, 2, 3]) check(idx.includes(`href="/direction-${n}/"`), `landing page links to /direction-${n}/ (empty basePath)`);
check(!idx.includes("cms-aila-prototype"), "no GitHub Pages basePath in default export");
const net = readFileSync("netlify.toml", "utf8"), vc = JSON.parse(readFileSync("vercel.json", "utf8"));
check(/publish\s*=\s*"out"/.test(net), "netlify.toml publishes out");
check(vc.outputDirectory === "out" && vc.trailingSlash === true, "vercel.json outputDirectory out, trailingSlash true");
process.exit(failed ? 1 : 0);
