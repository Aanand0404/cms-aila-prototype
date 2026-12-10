# Release readiness

**Conditional** — 6 lower-severity failure(s) open and 5 check(s) could not run.

This recommendation is advisory. The designated AIDAVIEW product, engineering or business owner keeps the release decision.

## What was assessed

|  |  |
|---|---|
| Build | not recorded |
| Environment | not recorded |
| Checks recorded | 41 |
| Passed / failed / blocked | 29 / 6 / 5 |

## Open failures

| Severity | Check | Page | Actual | Evidence |
|---|---|---|---|---|
| Low | axe-core with all rules, including best practice | All routes | 1 moderate best-practice 'region' issue on every page: the bell link (a[aria-label='Notifi | documents/screenshots/qa/ask-aila-1440.png |
| Low | axe all rules on the login page | /option-a/login/ | 3 moderate: landmark-main-is-top-level, landmark-no-duplicate-main, landmark-unique (the l | documents/screenshots/qa/login-1440.png |
| Medium | List state buttons change the page | Prototype bar: List state (Loading, Empt | The button highlights but the page never changes: full data is shown in every state on all | documents/screenshots/qa/contracts-error-1440.png |
| Medium | One search per screen | Students | Two search boxes: the top bar 'Search students by name or email' and the page 'Search stud | documents/screenshots/qa/ask-aila-1440.png |
| Low | Top bar under the prototype bar | Students (scrolled) | The search box in the sticky top bar is clipped at its top edge under the prototype bar | documents/screenshots/qa/ask-aila-1440.png |
| Low | Title and actions layout | /option-a/contracts/?id=k1 | Title wraps into a narrow column beside More and Download buttons; status chip and sample  | documents/screenshots/record-phone-375.png |

## Checks that could not run

| Check | Why |
|---|---|
| Review shortened empty and error copy | Blocked: the list-state control does not trigger them (see the previous row) |
| Tab cycles inside panel; focus returns on close | Could not inspect the focused element with the available browser actions |
| Open panel on each sidebar page | Routes load with 200; panel opened on dashboard and record only |
| gitleaks | 5 generic-api-key hits, all in .next build output or documents/defect-approvals.json from  |
| npm audit | 1 high in next 15.5.29 postcss chain, no fix available, pre-existing |

## Requirement coverage

|  |  |
|---|---|
| Covered | AC-1, AC-2, AC-4, AC-4 no colour-only meaning, Ask AILA must not change, Close via X, Deep links and refresh, Done-when 1, Done-when 2, Existing page (not changed by mission), Focus trapped and returned to button, Loading, empty and error states, Option A pages, Phone must not break, Phone nice to have, Record context, Resets on role change, Root index.html, Shorter empty states, Slide-over opens from right, Success metric: 0 axe violations of any severity, Trigger selector, Verify: all routes load, WCAG 2.2 AA, Works on every page, fewer borders and words, one primary button, visible focus states |
| Failed | AC-2, AC-4, Existing page (not changed by mission), Loading, empty and error states, Success metric: 0 axe violations of any severity, fewer borders and words |
| Not tested | none |

## Limitations

- The build and environment were not recorded, so this report cannot say exactly what it assessed.
- 5 check(s) could not run and were not retried.

Full results: `documents/qa-report.csv`.
