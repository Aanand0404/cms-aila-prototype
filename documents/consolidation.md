# Consolidation of open pull requests

Integration branch: the working tree on top of `main` (1339bec), delivered by the platform as `ensembleon/8d078441`. All three open PRs branch from the same base, 1339bec.

## Open pull requests reviewed

| PR | Title | Head | Files vs main | Result |
| --- | --- | --- | --- | --- |
| #2 | CMS Option A: AILA palette, less clutter, shorter copy, WCAG 2.2 AA | 3bc5c95 (10/12/2026) | 102 | Merged in full. Kit changes (Button, Pill, assistant) folded into `src/kit`; Option A screens restored under `src/app/option-a`. **Superseded: close.** |
| #3 | Option A: calm two-line Approvals list with side panel | 4489db8 (14/12/2026) | 43 | Merged in full, including `scripts/verify-approvals.mjs` (now part of `npm test`). **Superseded: close.** |
| #4 | CMS redesign: three directions on one shared AILA foundation | d05862a (14/12/2026) | 242 | Merged in full (Directions 1 to 3, `src/kit`, `src/d3`, scripts), except its deletion of Option A, which is reverted. **Superseded: close.** |
| #1 | Ask AILA slide-over, host-agnostic static export, export tests | | | Already merged into main. Nothing to do. |

The `origin/ensembleon/*` branches have no open PRs and are not part of this consolidation.

## Work from this mission on top

- Font match (Frontend Engineer): `src/kit/theme/typography.css`, imported by `src/app/globals.css`. Option A inherits it: it has no Google font imports after the merge.
- Direction 3 crash and tidy-ups (Frontend Engineer): `src/kit/data/stableSelect.ts`, `store.ts`, `useMockLoad.ts`, `ListStateSwitch.tsx`, Direction 2 home states, Direction 1 collapsible sidebar, `scripts/test-selectors.mjs`.
- Collapsible navigation for Option A (Frontend Engineer, user request): `src/app/option-a/_components/Shell.tsx`, `Sidebar.tsx`, localStorage key `cms-oa-nav-collapsed`.

## Conflicts resolved

| File | Conflict | Resolution (newest intended behaviour) |
| --- | --- | --- |
| `src/app/option-a/**` (26 files) | PR #2 edits Option A; PR #4 deletes the whole folder | Kept Option A with PR #2 and #3 applied. PR #4's description never mentions retiring Option A, and this mission's objective requires Option A to pick up the shared font tokens. |
| `src/app/option-a/approvals/page.tsx` | PR #2 restyled the card list; PR #3 rewrote it as a two-line list with a side panel | Took PR #3 (newer, 14/12/2026, a deliberate rewrite of this screen). |
| `src/app/globals.css` | PR #2 added Option A alias tokens; PR #4 replaced the file with the shared foundation; the font step removed the old type block | Kept PR #4 plus the font step, then re-added PR #2's six missing aliases (`sidebar-active`, `sidebar-active-border`, `sidebar-text`, `sidebar-muted`, `sidebar-border`, `subtle`) and its `.on-dark` focus rule as an additive block at the end. |
| `src/kit/ui/Button.tsx`, `Pill.tsx` | Both PR #2 and PR #4 changed them | PR #4's versions with PR #2's AILA palette changes folded in (resolved in the earlier consolidation pass; type check clean). |
| `package.json` | PR #3 added `verify-approvals` to `test`; PR #4 and the crash step rewrote `test` | One `test` script that runs all checks: export, regressions, selectors and approvals. |
| `documents/*` (qa-run.json, defects.md, jira-defects.*, qa-report.csv, release-readiness.md, defect-approvals.json, qa/02-*.csv) | Each PR regenerated its own QA reports | Kept the newest (PR #4 and this mission's QA outputs). Reports, not code. |

## Tidy-up applied while restoring Option A

- "Sample data" now shows once in Option A, in its prototype bar: `SampleTag` in `src/app/option-a/_components/ui.tsx` renders nothing, so page headers no longer repeat it.
- The landing page (`src/app/page.tsx`) links to Option A, so the crawl reaches it.

## Checks run on the integration tree

- No conflict markers in `src`, `scripts`, `documents`, `README.md` or `package.json`.
- `npx tsc --noEmit`: clean. `eslint` on `src/app/option-a`, `src/app/page.tsx`, `scripts/verify-approvals.mjs`: clean.
- `npm run build`: compiles; static export writes `out/index.html`, `out/option-a/index.html`, `out/option-a/approvals/index.html` and all direction routes.
- `npm test`: 38 checks pass.
- `/option-a/approvals/` at 1440px: renders with the shared font, AILA sidebar colours and one "Sample data" label, with 0 console errors (`documents/screenshots/option-a-approvals-restored-1440.png`).

## For the QA step

Close PRs #2, #3 and #4 with a comment pointing to the single new PR, then open that PR into `main`.
