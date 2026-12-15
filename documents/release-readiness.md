# Release readiness

**Not Ready** — 5 open critical-severity failure(s).

This recommendation is advisory. The designated AIDAVIEW product, engineering or business owner keeps the release decision.

## What was assessed

|  |  |
|---|---|
| Build | not recorded |
| Environment | not recorded |
| Checks recorded | 119 |
| Passed / failed / blocked | 86 / 25 / 6 |

## Open failures

| Severity | Check | Page | Actual | Evidence |
|---|---|---|---|---|
| Low | Change line reads in plain words | /option-a/approvals/ | Rows 'End date As issued → +8 weeks' and 'Start date As issued → 1 August' run the label a | documents/screenshots/qa2-list-1440.png |
| Low | Empty list state shows the short empty message | /option-a/approvals/?state=empty | URL becomes ?state=empty but the four rows still show, so the short empty message cannot b | documents/screenshots/qa2-empty-1440.png |
| Low | Loading and Error list states render | /option-a/approvals/?state=loading | Not rendered: page.tsx has no loading or error branch, rows always show. Same as before th | documents/screenshots/qa2-empty-1440.png |
| Low | Badge matches the visible count | /option-a/approvals/ | Badge shows 5 though only 4 wait on the user. Present before the redesign and outside scop | documents/screenshots/qa2-list-1440.png |
| High | Loading | /direction-1/notifications/?state=loadin | Loading shown, but axe reports serious aria-prohibited-attr on the .divide-y list at all f | documents/screenshots/ux-notif-state-loading-1440.png |
| High | Overflow | /direction-1/ | Page is 218px wider than the screen. The expiring table (min-w-[640px], ExpiringTable.tsx  | documents/screenshots/ux-dash-375-overflow.png |
| Low | Loading skeleton | /direction-1/?state=loading | Skeleton shows but heading still says 14 things need you today | documents/screenshots/ux-d1-home-loading-1440.png |
| Low | Error state | /direction-1/approvals/?state=error | Error and Retry show but header and tabs still say 4, 1, 2 | documents/screenshots/ux-d1-approvals-error-1440.png |
| Low | Empty state | /direction-1/contracts/?state=empty | Message shows but subtitle says 12 contracts | documents/screenshots/ux-d1-contracts-empty-1440.png |
| Low | Search placeholder fits | /direction-2/ | Placeholder cut off (conti) | documents/screenshots/ux-d2-home-error-1440.png |
| Low | Student field and truncation | /direction-3/contracts/?id=k12 | Student shows None and approval titles are cut with an ellipsis | documents/screenshots/ux-d3-k12-1440.png |
| Medium | Rows readable | /direction-3/approvals/ | Titles truncate (Variation VR-0...) so rows look identical | documents/screenshots/ux-d3-approvals-375.png |
| Medium | SAT view | /direction-1/approvals/ | Users hidden but VR-031 from Daniel Okafor is in his own queue | documents/screenshots/ux-d1-sat-approvals-1440.png |
| Low | Menu closes after choice | /direction-1/approvals/ | Menu stays open over Review next | documents/screenshots/ux-d1-sat-approvals-1440.png |
| Low | Compare with user mockup | /direction-1/approvals/ | Single summary line per row and no inline Return and Approve | documents/screenshots/ux-d1-nav-collapsed-1440.png |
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
| SAT view | Not tested in this step (browser menu switching not run); the build step reports 8 SAT ite |
| Contrast measurement | Visual review only and no obvious low contrast seen |
| Option A screens | Option A was retired by PR #4 and no longer exists |
| Run axe on changed screens | Run by the platform check |
| gitleaks | 5 generic-api-key hits, all in .next build output or documents/defect-approvals.json from  |
| npm audit | 1 high in next 15.5.29 postcss chain, no fix available, pre-existing |

## Requirement coverage

|  |  |
|---|---|
| Covered | AC-axe, AC-build, AC-focus, AC-host, AC-phone, AC-routes, Accessibility WCAG 2.2 AA, Admins and SATs can approve, All Unread Mentions tabs, Approvals, Approve or return, Ask AILA behaviour unchanged, Bell shows unread count and dropdown, Calm home, Calm uncluttered screens, Charts keyboard and click-through, Check expiring contracts, Custom range with date picker, Design 1, Design 2, Design 3, Design 4, Design 5, Design 6, Design system: AILA dev, Devices: phone nice to have, Direction 1 covers every CMS screen, Direction 3 records render with no errors, Done-when 1, Done-when 2, Empty state, Empty/loading/error states work, Error state, Every route loads, Every route loads with no 404s or console errors, Filters kept in URL and remembered, Find and update a company record, Find and update a student, Focus return, Landing compares three directions, Loading state, Loading states work, Must not change other screens, Netlify and Vercel, New tests, No sideways scroll, No sideways scroll at 375px, Notifications page at 375px, Palette, Phone does not break, Phone secondary, Phone should not break, Plain wording, Record pages, Responsive at 768 1024 1400, Role permissions, Role-aware items for SAT, SAT never reaches Users, Sample data clarity, Sample data label once only, Sample date marked, Short empty state, Side panel, Slide-over behaviour, Static export, Tier strip Bronze Silver Platinum no Gold, Two-line rows, User request: navigation collapsible, WCAG 1.4.3, WCAG 2.2 AA, WCAG 2.4.3, WCAG 2.4.7, axe 0 serious WCAG 2.2 AA, keyboard, list, no 404s, one primary action, permissions, record, upload |
| Failed | Admins and SATs can approve, Calm home, Calm uncluttered screens, Check expiring contracts, Design 2, Design 5, Design 6, Design system: AILA dev, Empty/loading/error states work, Find and update a company record, Loading state, No sideways scroll at 375px, Phone secondary, Phone should not break, Sample data clarity, one primary action |
| Not tested | none |

## Limitations

- The build and environment were not recorded, so this report cannot say exactly what it assessed.
- 6 check(s) could not run and were not retried.
- 4 failure(s) have no screenshot.

Full results: `documents/qa-report.csv`.
