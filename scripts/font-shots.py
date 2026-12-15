"""Capture 1440px font screenshots and computed type styles for the home and approvals page of each direction.

Usage: python3 scripts/font-shots.py <base_url_directions> <base_url_option_a> <out_dir>
Either base URL may be '-' to skip it. Writes <out_dir>/*.png and <out_dir>/computed-styles.json.
"""
import json
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

DIRS, OPT_A, OUT = sys.argv[1], sys.argv[2], Path(sys.argv[3])
PAGES = []
if DIRS != "-":
    for d in ("direction-1", "direction-2", "direction-3"):
        PAGES += [(f"{d}-home", f"{DIRS}/{d}/"), (f"{d}-approvals", f"{DIRS}/{d}/approvals/")]
if OPT_A != "-":
    PAGES += [("option-a-home", f"{OPT_A}/option-a/"), ("option-a-approvals", f"{OPT_A}/option-a/approvals/")]

PROBE = """async () => {
  const pick = (sel) => { const el = document.querySelector(sel); if (!el) return null;
    const s = getComputedStyle(el);
    return { family: s.fontFamily, size: s.fontSize, weight: s.fontWeight, lineHeight: s.lineHeight }; };
  const cls = await new Promise((done) => { let n = 0;
    new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) n += e.value; }))
      .observe({ type: 'layout-shift', buffered: true });
    setTimeout(() => done(n), 200); });
  return { cls, body: pick('body'), h1: pick('h1'), h2: pick('h2'), h3: pick('h3'), button: pick('button'),
           fontsLoaded: [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family + ' ' + f.weight) };
}"""

OUT.mkdir(parents=True, exist_ok=True)
report = {}
with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1440, "height": 900})
    errors = []
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    for name, url in PAGES:
        errors.clear()
        resp = page.goto(url, wait_until="networkidle")
        page.evaluate("document.fonts.ready")
        page.wait_for_timeout(400)
        page.screenshot(path=str(OUT / f"{name}.png"))
        report[name] = {"url": url, "status": resp.status if resp else None, "console_errors": list(errors),
                        **page.evaluate(PROBE)}
        print(name, report[name]["status"], report[name]["body"], len(errors), "errors")
    browser.close()
(OUT / "computed-styles.json").write_text(json.dumps(report, indent=2))
