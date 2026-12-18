# Jira defects, awaiting triage

15 prepared, 5 at Medium severity or above.

**Nothing here has been filed.** These were produced by automated checks and have not been seen by a person. Keep, edit or drop each one, then raise the ones that are real. Filing straight from automated output puts unverified findings on the board and costs the team's trust in the system.

## 1. [Highest] Open a company record

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** Open a company record
**Where.** /direction-3/companies/?id=c2 (also c3 c6)
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Cause: useStore selector in src/d3/records/companies/CompanyRecord.tsx line 20 returns a new array from .filter() each render, so the store loops. Select the stable s.contracts then filter with useMem

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 9ca05e1b-bd24-483a-94d1-a146924c11a7
- Requirements: Find and update a company record

**Evidence.**
- documents/screenshots/qa5-d3-company-crash-1440.png
```

## 2. [Highest] Open a contract record

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** Open a contract record
**Where.** /direction-3/contracts/?id=k4 (also k5 k12)
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Same cause: ContractRecord.tsx lines 16 and 17 and ContractsScreen.tsx line 39 use selectors that build new arrays. Fix the same way

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 9ca05e1b-bd24-483a-94d1-a146924c11a7
- Requirements: Check expiring contracts

**Evidence.**
- documents/screenshots/qa5-d3-company-crash-1440.png
```

## 3. [Highest] Open at 375px

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** Open at 375px
**Where.** /direction-3/companies/?id=c2
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Fixed by the same selector fix

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 9ca05e1b-bd24-483a-94d1-a146924c11a7
- Requirements: Phone should not break
```

## 4. [Medium] List-state buttons (Loading, Empty, Error) change nothing

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** List-state buttons (Loading, Empty, Error) change nothing
**Where.** Dashboard, Contracts, Approvals, Students
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Connect the buttons to the lists or remove them

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 9ca05e1b-bd24-483a-94d1-a146924c11a7
```

## 5. [Medium] SAT sees own submission

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** SAT sees own submission
**Where.** Direction 1 approvals
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Exclude viewer submissions from SAT queue

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 9ca05e1b-bd24-483a-94d1-a146924c11a7

**Evidence.**
- documents/screenshots/ux-d1-sat-approvals-1440.png
```

## 6. [Low] Change line reads in plain words  _(low severity: may not need its own ticket)_

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** Change line reads in plain words
**Where.** /option-a/approvals/
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Show 'End date: as issued' or drop the label and say 'Was as issued, now +8 weeks'

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 9ca05e1b-bd24-483a-94d1-a146924c11a7
- Requirements: Design 2, Design 6

**Evidence.**
- documents/screenshots/qa2-list-1440.png
```

## 7. [Low] Empty list state shows the short empty message  _(low severity: may not need its own ticket)_

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** Empty list state shows the short empty message
**Where.** /option-a/approvals/?state=empty
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Read the list-state value in page.tsx and show the empty message for 'empty'

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 9ca05e1b-bd24-483a-94d1-a146924c11a7
- Requirements: Design 6

**Evidence.**
- documents/screenshots/qa2-empty-1440.png
```

## 8. [Low] Loading and Error list states render  _(low severity: may not need its own ticket)_

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** Loading and Error list states render
**Where.** /option-a/approvals/?state=loading
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Add skeleton rows and a short error with Retry, reusing kit States

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 9ca05e1b-bd24-483a-94d1-a146924c11a7
- Requirements: Design 6

**Evidence.**
- documents/screenshots/qa2-empty-1440.png
```

## 9. [Low] Badge matches the visible count  _(low severity: may not need its own ticket)_

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** Badge matches the visible count
**Where.** /option-a/approvals/
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Count only 'Waiting on you' items in the sidebar badge

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 9ca05e1b-bd24-483a-94d1-a146924c11a7
- Requirements: Design 5

**Evidence.**
- documents/screenshots/qa2-list-1440.png
```

## 10. [Low] Title and actions layout  _(low severity: may not need its own ticket)_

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
- Run: 9ca05e1b-bd24-483a-94d1-a146924c11a7
- Requirements: Existing page (not changed by mission)

**Evidence.**
- documents/screenshots/record-phone-375.png
```

## 11. [Low] Count items on Needs you today  _(low severity: may not need its own ticket)_

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** Count items on Needs you today
**Where.** /direction-1/
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Show top 5 with a "See all 14" link

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 9ca05e1b-bd24-483a-94d1-a146924c11a7
- Requirements: Calm uncluttered screens, one primary action

**Evidence.**
- documents/screenshots/qa5-d1-after-escape-375.png
```

## 12. [Low] Read the greeting date  _(low severity: may not need its own ticket)_

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** Read the greeting date
**Where.** /direction-1/ home
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Pin the sample date once in the Sample data menu or use the live date

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 9ca05e1b-bd24-483a-94d1-a146924c11a7
- Requirements: Sample data clarity

**Evidence.**
- documents/screenshots/qa5-d1-home-375.png
```

## 13. [Low] Sample data  _(low severity: may not need its own ticket)_

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** Sample data
**Where.** Staff list in public JS chunk
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Replace with fake address before sharing

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 9ca05e1b-bd24-483a-94d1-a146924c11a7
```

## 14. [Low] Advisory  _(low severity: may not need its own ticket)_

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** Advisory
**Where.** npm audit
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Track Next.js upgrade

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 9ca05e1b-bd24-483a-94d1-a146924c11a7
```

## 15. [Low] Home lists only a few items  _(low severity: may not need its own ticket)_

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** Home lists only a few items
**Where.** /direction-1/
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Show top 5 with See all 14

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 9ca05e1b-bd24-483a-94d1-a146924c11a7
- Requirements: Calm home

**Evidence.**
- documents/screenshots/final-d1-home-1440.png
```
