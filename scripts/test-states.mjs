// Guards the state fixes: Direction 2 approvals must render its empty state, Direction 3 records must not overflow, no serif Georgia on the assistant.
import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";
let fail = 0;
const check = (name, ok) => { console.log(`${ok ? "ok  " : "FAIL"} ${name}`); if (!ok) fail++; };
const d2 = readFileSync("src/app/direction-2/_components/approvals/ApprovalsScreen.tsx", "utf8");
check("D2 approvals draws content when state is empty", /state === "ready" \|\| forcedEmpty/.test(d2));
const rl = readFileSync("src/d3/records/RecordLayout.tsx", "utf8");
check("D3 record grid column can shrink (no phone overflow)", rl.includes("minmax(0,1fr)"));
check("No hard-coded Georgia in src", execSync("grep -rl Georgia src || true").toString().trim() === "");
process.exit(fail ? 1 : 0);
