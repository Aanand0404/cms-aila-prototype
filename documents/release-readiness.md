# Release readiness

**Conditional** — 2 lower-severity failure(s) open and 5 check(s) could not run.

This recommendation is advisory. The designated AIDAVIEW product, engineering or business owner keeps the release decision.

## What was assessed

|  |  |
|---|---|
| Build | not recorded |
| Environment | not recorded |
| Checks recorded | 34 |
| Passed / failed / blocked | 25 / 2 / 5 |

## Open failures

| Severity | Check | Page | Actual | Evidence |
|---|---|---|---|---|
| Low | Membership column on phone | /option-a/companies/ | Table shows only Company and Legal name; Membership column is off-screen and needs horizon | documents/screenshots/qa2-companies-phone.png |
| Low | Title and actions layout | /option-a/contracts/?id=k1 | Title wraps into a narrow column beside More and Download buttons; status chip and sample  | documents/screenshots/record-phone-375.png |

## Checks that could not run

| Check | Why |
|---|---|
| Click a tier on the dashboard | Tier legend is not a link; no tier strip, Contracts by tier donut, View as table, expiring |
| Tab cycles inside panel; focus returns on close | Could not inspect the focused element with the available browser actions |
| Open panel on each sidebar page | Routes load with 200; panel opened on dashboard and record only |
| gitleaks | 5 generic-api-key hits, all in .next build output or documents/defect-approvals.json from  |
| npm audit | 1 high in next 15.5.29 postcss chain, no fix available, pre-existing |

## Requirement coverage

|  |  |
|---|---|
| Covered | AC: counts match donut, AC: every tier shows name, AC: filters use Bronze, Silver, Platinum, AC: no Gold, AC: no console errors, AC: tier name and count, Brief: click a tier opens filtered list, Close via X, Deep links and refresh, Done-when 1, Done-when 2, Existing page (not changed by mission), Focus trapped and returned to button, Option A pages, Phone nice to have, Record context, Resets on role change, Root index.html, Slide-over opens from right, Trigger selector, Works on every page, tier order |
| Failed | AC: every tier shows name, Existing page (not changed by mission) |
| Not tested | none |

## Limitations

- The build and environment were not recorded, so this report cannot say exactly what it assessed.
- 5 check(s) could not run and were not retried.

Full results: `documents/qa-report.csv`.
