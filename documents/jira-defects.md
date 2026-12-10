# Jira defects, awaiting triage

6 prepared, 2 at Medium severity or above.

**Nothing here has been filed.** These were produced by automated checks and have not been seen by a person. Keep, edit or drop each one, then raise the ones that are real. Filing straight from automated output puts unverified findings on the board and costs the team's trust in the system.

## 1. [Medium] List state buttons change the page

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** List state buttons change the page
**Where.** Prototype bar: List state (Loading, Empty, Error)
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Connect the list-state control to the lists, or remove it. I did not check whether it was already inert before this mission

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 18e7d726-a51e-493c-85b5-1b85005acd94
- Requirements: Loading, empty and error states

**Evidence.**
- documents/screenshots/qa/contracts-error-1440.png
```

## 2. [Medium] One search per screen

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** One search per screen
**Where.** Students
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Keep one search; hide the top bar search on pages that have their own

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 18e7d726-a51e-493c-85b5-1b85005acd94
- Requirements: AC-2, fewer borders and words

**Evidence.**
- documents/screenshots/qa/ask-aila-1440.png
```

## 3. [Low] axe-core with all rules, including best practice  _(low severity: may not need its own ticket)_

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** axe-core with all rules, including best practice
**Where.** All routes
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Put the top bar inside a <header> landmark (or the bell link inside the nav or main landmark)

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 18e7d726-a51e-493c-85b5-1b85005acd94
- Requirements: AC-4, Success metric: 0 axe violations of any severity

**Evidence.**
- documents/screenshots/qa/ask-aila-1440.png
```

## 4. [Low] axe all rules on the login page  _(low severity: may not need its own ticket)_

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** axe all rules on the login page
**Where.** /option-a/login/
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Make the login panel a div or section, not a second main; give the login page an h1 at phone width

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 18e7d726-a51e-493c-85b5-1b85005acd94
- Requirements: AC-4, Success metric: 0 axe violations of any severity

**Evidence.**
- documents/screenshots/qa/login-1440.png
```

## 5. [Low] Top bar under the prototype bar  _(low severity: may not need its own ticket)_

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** Top bar under the prototype bar
**Where.** Students (scrolled)
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Offset the sticky top bar by the prototype bar height

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 18e7d726-a51e-493c-85b5-1b85005acd94
- Requirements: AC-2

**Evidence.**
- documents/screenshots/qa/ask-aila-1440.png
```

## 6. [Low] Title and actions layout  _(low severity: may not need its own ticket)_

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** Title and actions layout
**Where.** /option-a/contracts/?id=k1
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Stack action buttons under title below 640px (pre-existing, outside mission scope)

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 18e7d726-a51e-493c-85b5-1b85005acd94
- Requirements: Existing page (not changed by mission)

**Evidence.**
- documents/screenshots/record-phone-375.png
```
