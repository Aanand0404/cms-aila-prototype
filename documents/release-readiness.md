# Release readiness

**Not Ready** — 3 open critical-severity failure(s).

This recommendation is advisory. The designated AIDAVIEW product, engineering or business owner keeps the release decision.

## What was assessed

|  |  |
|---|---|
| Build | not recorded |
| Environment | not recorded |
| Checks recorded | 145 |
| Passed / failed / blocked | 96 / 15 / 7 |

## Open failures

| Severity | Check | Page | Actual | Evidence |
|---|---|---|---|---|
| Low | Change line reads in plain words | /option-a/approvals/ | Rows 'End date As issued → +8 weeks' and 'Start date As issued → 1 August' run the label a | documents/screenshots/qa2-list-1440.png |
| Low | Empty list state shows the short empty message | /option-a/approvals/?state=empty | URL becomes ?state=empty but the four rows still show, so the short empty message cannot b | documents/screenshots/qa2-empty-1440.png |
| Low | Loading and Error list states render | /option-a/approvals/?state=loading | Not rendered: page.tsx has no loading or error branch, rows always show. Same as before th | documents/screenshots/qa2-empty-1440.png |
| Low | Badge matches the visible count | /option-a/approvals/ | Badge shows 5 though only 4 wait on the user. Present before the redesign and outside scop | documents/screenshots/qa2-list-1440.png |
| Low | Title and actions layout | /option-a/contracts/?id=k1 | Title wraps into a narrow column beside More and Download buttons; status chip and sample  | documents/screenshots/record-phone-375.png |
| Medium | List-state buttons (Loading, Empty, Error) change nothing | Dashboard, Contracts, Approvals, Student | Not connected to lists (found in earlier step, not changed here) | none |
| Critical | Open a company record | /direction-3/companies/?id=c2 (also c3 c | Blank page: "Application error: a client-side exception has occurred". Whole page crashes | documents/screenshots/qa5-d3-company-crash-1440.png |
| Critical | Open a contract record | /direction-3/contracts/?id=k4 (also k5 k | Same blank crash page | documents/screenshots/qa5-d3-company-crash-1440.png |
| Critical | Open at 375px | /direction-3/companies/?id=c2 | Same crash at phone width | none |
| Low | Count items on Needs you today | /direction-1/ | The home lists all 14 items at once (3 shown above the fold on desktop, 14 rows on phone), | documents/screenshots/qa5-d1-after-escape-375.png |
| Low | Read the greeting date | /direction-1/ home | Shows Friday 4 December 2026 while today is 14/12/2026; overdue counts are relative to 4 D | documents/screenshots/qa5-d1-home-375.png |
| Medium | SAT sees own submission | Direction 1 approvals | VR-031 by Daniel Okafor in his own queue (not changed) | documents/screenshots/ux-d1-sat-approvals-1440.png |
| Low | Sample data | Staff list in public JS chunk | Includes e.marsh@ucl.ac.uk | none |
| Low | Advisory | npm audit | 1 high via next/postcss, no fix available | none |
| Low | Home lists only a few items | /direction-1/ | Lists all 14 items; greeting date is sample 04/12/2026 | documents/screenshots/final-d1-home-1440.png |

## Checks that could not run

| Check | Why |
|---|---|
| Tier counts Bronze Silver Platinum no Gold | No tier-count widget exists in the app; tiers appear per company (data: 2 Bronze 3 Silver  |
| Tab cycles inside panel; focus returns on close | Could not inspect the focused element with the available browser actions |
| Open panel on each sidebar page | Routes load with 200; panel opened on dashboard and record only |
| Run axe on changed screens | Run by the platform check |
| gitleaks | 5 generic-api-key hits, all in .next build output or documents/defect-approvals.json from  |
| npm audit | 1 high in next 15.5.29 postcss chain, no fix available, pre-existing |
| gitleaks run_check | Tool errored: unrecognized arguments --paths |

## Requirement coverage

|  |  |
|---|---|
| Covered | 360px sticky rail, 375px, AC-axe, AC-build, AC-focus, AC-host, AC-phone, AC-routes, All five states present, Approvals, Approve or return, Ask AILA behaviour unchanged, Bell with unread count, Calm home, Calm uncluttered screens, Check expiring contracts, Close via X, Consistent role name, Contrast in dark theme, Custom date range with validation, Dashboard view, Deep links and refresh, Design 1, Design 2, Design 3, Design 4, Design 5, Design 6, Devices: phone nice to have, Direction 1 covers every CMS screen, Done-when 1, Done-when 2, Donut and bars keyboard and click filtering, Dropdown fits phone width, Empty filter state, Empty/loading/error states work, Every route loads, Every route loads with no 404s or console errors, Existing page (not changed by mission), Find and update a company record, Find and update a student, Focus order and visible focus, Focus return, Focus trapped and returned to button, Home view toggle default Both, Landing compares three directions, Loading states work, Mark all as read, Matches the approved HTML mockup, Morning brief with one action per line, Must not change other screens, Needs attention capped at 5, Netlify and Vercel, New tests, No Gold, No interactive controls under 24px (WCAG 2.5.8), No sideways scroll, Notification dates relative to today (17/12/2026), Option A pages, Palette, Phone does not break, Phone nice to have, Phone should not break, Plain wording, Plural wording in chart labels, Record context, Record pages, Regression, Resets on role change, Role permissions, Root index.html, SAT does not see admin-only items, SAT never reaches Users, Sample data clarity, See all, Short empty state, Side panel, Slide-over behaviour, Slide-over opens from right, Stack below 1100px, Static export, Tier strip and range chips filter the page, Tiers have no Gold, Trigger selector, Two-line rows, Up next checkboxes, View as table option on both charts, View toggle remembered in localStorage, WCAG 1.4.3, WCAG 2.2 AA, WCAG 2.4.3, WCAG 2.4.7, WCAG 2.5.3 Label in Name, Wording consistent with the Needs attention caption, Works on every page, axe clean, dropdown, framework null, keyboard, list, no 404s, one primary action, permissions, record, severity in words, upload |
| Failed | Calm home, Calm uncluttered screens, Check expiring contracts, Design 2, Design 5, Design 6, Existing page (not changed by mission), Find and update a company record, Phone should not break, Sample data clarity, one primary action |
| Not tested | none |

## Limitations

- The build and environment were not recorded, so this report cannot say exactly what it assessed.
- 7 check(s) could not run and were not retried.
- 4 failure(s) have no screenshot.

Full results: `documents/qa-report.csv`.
