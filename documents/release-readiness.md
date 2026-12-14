# Release readiness

**Conditional** — 5 lower-severity failure(s) open and 4 check(s) could not run.

This recommendation is advisory. The designated AIDAVIEW product, engineering or business owner keeps the release decision.

## What was assessed

|  |  |
|---|---|
| Build | not recorded |
| Environment | not recorded |
| Checks recorded | 52 |
| Passed / failed / blocked | 42 / 5 / 4 |

## Open failures

| Severity | Check | Page | Actual | Evidence |
|---|---|---|---|---|
| Low | Change line reads in plain words | /option-a/approvals/ | Rows 'End date As issued → +8 weeks' and 'Start date As issued → 1 August' run the label a | documents/screenshots/qa2-list-1440.png |
| Low | Empty list state shows the short empty message | /option-a/approvals/?state=empty | URL becomes ?state=empty but the four rows still show, so the short empty message cannot b | documents/screenshots/qa2-empty-1440.png |
| Low | Loading and Error list states render | /option-a/approvals/?state=loading | Not rendered: page.tsx has no loading or error branch, rows always show. Same as before th | documents/screenshots/qa2-empty-1440.png |
| Low | Badge matches the visible count | /option-a/approvals/ | Badge shows 5 though only 4 wait on the user. Present before the redesign and outside scop | documents/screenshots/qa2-list-1440.png |
| Low | Title and actions layout | /option-a/contracts/?id=k1 | Title wraps into a narrow column beside More and Download buttons; status chip and sample  | documents/screenshots/record-phone-375.png |

## Checks that could not run

| Check | Why |
|---|---|
| Tab cycles inside panel; focus returns on close | Could not inspect the focused element with the available browser actions |
| Open panel on each sidebar page | Routes load with 200; panel opened on dashboard and record only |
| gitleaks | 5 generic-api-key hits, all in .next build output or documents/defect-approvals.json from  |
| npm audit | 1 high in next 15.5.29 postcss chain, no fix available, pre-existing |

## Requirement coverage

|  |  |
|---|---|
| Covered | Close via X, Deep links and refresh, Design 1, Design 2, Design 3, Design 4, Design 5, Design 6, Devices: phone nice to have, Done-when 1, Done-when 2, Existing page (not changed by mission), Focus return, Focus trapped and returned to button, Must not change other screens, New tests, No sideways scroll, Option A pages, Phone nice to have, Plain wording, Record context, Resets on role change, Role permissions, Root index.html, Short empty state, Side panel, Slide-over opens from right, Static export, Trigger selector, Two-line rows, WCAG 1.4.3, WCAG 2.2 AA, WCAG 2.4.3, WCAG 2.4.7, Works on every page, permissions |
| Failed | Design 2, Design 5, Design 6, Existing page (not changed by mission) |
| Not tested | none |

## Limitations

- The build and environment were not recorded, so this report cannot say exactly what it assessed.
- 4 check(s) could not run and were not retried.

Full results: `documents/qa-report.csv`.
