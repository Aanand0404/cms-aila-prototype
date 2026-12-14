# Release readiness

**Not Ready** — 3 open critical-severity failure(s).

This recommendation is advisory. The designated AIDAVIEW product, engineering or business owner keeps the release decision.

## What was assessed

|  |  |
|---|---|
| Build | not recorded |
| Environment | not recorded |
| Checks recorded | 53 |
| Passed / failed / blocked | 38 / 7 / 5 |

## Open failures

| Severity | Check | Page | Actual | Evidence |
|---|---|---|---|---|
| Low | Title and actions layout | /option-a/contracts/?id=k1 | Title wraps into a narrow column beside More and Download buttons; status chip and sample  | documents/screenshots/record-phone-375.png |
| Critical | Open a company record | /direction-3/companies/?id=c2 (also c3 c | Blank page: "Application error: a client-side exception has occurred". Whole page crashes | documents/screenshots/qa5-d3-company-crash-1440.png |
| Critical | Open a contract record | /direction-3/contracts/?id=k4 (also k5 k | Same blank crash page | documents/screenshots/qa5-d3-company-crash-1440.png |
| Critical | Open at 375px | /direction-3/companies/?id=c2 | Same crash at phone width | none |
| Low | Count items on Needs you today | /direction-1/ | The home lists all 14 items at once (3 shown above the fold on desktop, 14 rows on phone), | documents/screenshots/qa5-d1-after-escape-375.png |
| Low | Read the greeting date | /direction-1/ home | Shows Friday 4 December 2026 while today is 14/12/2026; overdue counts are relative to 4 D | documents/screenshots/qa5-d1-home-375.png |
| Low | Home lists only a few items | /direction-1/ | Lists all 14 items; greeting date is sample 04/12/2026 | documents/screenshots/final-d1-home-1440.png |

## Checks that could not run

| Check | Why |
|---|---|
| Tab cycles inside panel; focus returns on close | Could not inspect the focused element with the available browser actions |
| Open panel on each sidebar page | Routes load with 200; panel opened on dashboard and record only |
| Run axe on changed screens | Run by the platform check |
| gitleaks | 5 generic-api-key hits, all in .next build output or documents/defect-approvals.json from  |
| npm audit | 1 high in next 15.5.29 postcss chain, no fix available, pre-existing |

## Requirement coverage

|  |  |
|---|---|
| Covered | Approvals, Approve or return, Ask AILA behaviour unchanged, Calm home, Calm uncluttered screens, Check expiring contracts, Close via X, Deep links and refresh, Direction 1 covers every CMS screen, Done-when 1, Done-when 2, Empty/loading/error states work, Every route loads, Every route loads with no 404s or console errors, Existing page (not changed by mission), Find and update a company record, Find and update a student, Focus trapped and returned to button, Landing compares three directions, Loading states work, Netlify and Vercel, Option A pages, Palette, Phone does not break, Phone nice to have, Phone should not break, Record context, Record pages, Resets on role change, Root index.html, SAT never reaches Users, Sample data clarity, Slide-over behaviour, Slide-over opens from right, Trigger selector, WCAG 2.2 AA, Works on every page, keyboard, list, no 404s, one primary action, record, upload |
| Failed | Calm home, Calm uncluttered screens, Check expiring contracts, Existing page (not changed by mission), Find and update a company record, Phone should not break, Sample data clarity, one primary action |
| Not tested | none |

## Limitations

- The build and environment were not recorded, so this report cannot say exactly what it assessed.
- 5 check(s) could not run and were not retried.
- 1 failure(s) have no screenshot.

Full results: `documents/qa-report.csv`.
