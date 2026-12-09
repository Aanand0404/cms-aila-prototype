// Checks the static export in out/ is host-agnostic. Run after `npm run build`: npm test
import { existsSync, readFileSync } from "node:fs";
const must = ["index.html", "404.html", "_redirects", "option-a/index.html", "option-a/students/index.html",
  "option-a/companies/index.html", "option-a/contracts/index.html", "option-a/approvals/index.html", "option-a/users/index.html"];
let failed = 0;
const check = (ok, msg) => { console.log(`${ok ? "PASS" : "FAIL"} ${msg}`); if (!ok) failed++; };
for (const f of must) check(existsSync(`out/${f}`), `out/${f} exists`);
const idx = existsSync("out/index.html") ? readFileSync("out/index.html", "utf8") : "";
check(idx.includes('href="/option-a/"'), "landing page links to /option-a/ (empty basePath)");
check(!idx.includes("cms-aila-prototype"), "no GitHub Pages basePath in default export");
const net = readFileSync("netlify.toml", "utf8"), vc = JSON.parse(readFileSync("vercel.json", "utf8"));
check(/publish\s*=\s*"out"/.test(net), "netlify.toml publishes out");
check(vc.outputDirectory === "out" && vc.trailingSlash === true, "vercel.json outputDirectory out, trailingSlash true");
process.exit(failed ? 1 : 0);
