# Jira defects, awaiting triage

25 prepared, 9 at Medium severity or above.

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
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7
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
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7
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
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7
- Requirements: Phone should not break
```

## 4. [High] Loading

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** Loading
**Where.** /direction-1/notifications/?state=loading
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Remove aria-label or aria-busy from the non-semantic element in the loading list (give it role=list or use a div with role=status)

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7
- Requirements: Loading state

**Evidence.**
- documents/screenshots/ux-notif-state-loading-1440.png
```

## 5. [High] Overflow

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** Overflow
**Where.** /direction-1/
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Add min-w-0 to the table section and its grid or flex parents so the wrapper scrolls instead of the page

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7
- Requirements: No sideways scroll at 375px

**Evidence.**
- documents/screenshots/ux-dash-375-overflow.png
```

## 6. [Medium] Rows readable

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** Rows readable
**Where.** /direction-3/approvals/
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Wrap titles and move status below

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7
- Requirements: Phone secondary

**Evidence.**
- documents/screenshots/ux-d3-approvals-375.png
```

## 7. [Medium] SAT view

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** SAT view
**Where.** /direction-1/approvals/
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Exclude items submitted by the viewer from their queue

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7
- Requirements: Admins and SATs can approve

**Evidence.**
- documents/screenshots/ux-d1-sat-approvals-1440.png
```

## 8. [Medium] List-state buttons (Loading, Empty, Error) change nothing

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
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7
```

## 9. [Medium] SAT sees own submission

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
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7

**Evidence.**
- documents/screenshots/ux-d1-sat-approvals-1440.png
```

## 10. [Low] Change line reads in plain words  _(low severity: may not need its own ticket)_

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
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7
- Requirements: Design 2, Design 6

**Evidence.**
- documents/screenshots/qa2-list-1440.png
```

## 11. [Low] Empty list state shows the short empty message  _(low severity: may not need its own ticket)_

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
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7
- Requirements: Design 6

**Evidence.**
- documents/screenshots/qa2-empty-1440.png
```

## 12. [Low] Loading and Error list states render  _(low severity: may not need its own ticket)_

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
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7
- Requirements: Design 6

**Evidence.**
- documents/screenshots/qa2-empty-1440.png
```

## 13. [Low] Badge matches the visible count  _(low severity: may not need its own ticket)_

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
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7
- Requirements: Design 5

**Evidence.**
- documents/screenshots/qa2-list-1440.png
```

## 14. [Low] Loading skeleton  _(low severity: may not need its own ticket)_

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** Loading skeleton
**Where.** /direction-1/?state=loading
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Hide the count while loading

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7
- Requirements: Empty/loading/error states work

**Evidence.**
- documents/screenshots/ux-d1-home-loading-1440.png
```

## 15. [Low] Error state  _(low severity: may not need its own ticket)_

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** Error state
**Where.** /direction-1/approvals/?state=error
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Hide counts in the error state

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7
- Requirements: Empty/loading/error states work

**Evidence.**
- documents/screenshots/ux-d1-approvals-error-1440.png
```

## 16. [Low] Empty state  _(low severity: may not need its own ticket)_

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** Empty state
**Where.** /direction-1/contracts/?state=empty
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Hide the total when empty

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7
- Requirements: Empty/loading/error states work

**Evidence.**
- documents/screenshots/ux-d1-contracts-empty-1440.png
```

## 17. [Low] Search placeholder fits  _(low severity: may not need its own ticket)_

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** Search placeholder fits
**Where.** /direction-2/
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Shorten placeholder or widen the box

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7

**Evidence.**
- documents/screenshots/ux-d2-home-error-1440.png
```

## 18. [Low] Student field and truncation  _(low severity: may not need its own ticket)_

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** Student field and truncation
**Where.** /direction-3/contracts/?id=k12
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Show a dash for no student and allow wrapping

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7

**Evidence.**
- documents/screenshots/ux-d3-k12-1440.png
```

## 19. [Low] Menu closes after choice  _(low severity: may not need its own ticket)_

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** Menu closes after choice
**Where.** /direction-1/approvals/
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Close the menu on role choice

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7

**Evidence.**
- documents/screenshots/ux-d1-sat-approvals-1440.png
```

## 20. [Low] Compare with user mockup  _(low severity: may not need its own ticket)_

Root cause is **hypothesis**. Confirm it before acting.

```
Found by automated testing. **This has not been triaged by a person.**

**What failed.** Compare with user mockup
**Where.** /direction-1/approvals/
**How often.** 1 check(s): unlabelled

**Root cause (hypothesis).** Not established. A tester suggested: Decide whether to adopt the mockup row layout

This cause is a hypothesis, not a finding. Confirm it before acting on it.

**What was tested.**
- Build: not recorded
- Environment: not recorded
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7
- Requirements: Design system: AILA dev

**Evidence.**
- documents/screenshots/ux-d1-nav-collapsed-1440.png
```

## 21. [Low] Count items on Needs you today  _(low severity: may not need its own ticket)_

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
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7
- Requirements: Calm uncluttered screens, one primary action

**Evidence.**
- documents/screenshots/qa5-d1-after-escape-375.png
```

## 22. [Low] Read the greeting date  _(low severity: may not need its own ticket)_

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
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7
- Requirements: Sample data clarity

**Evidence.**
- documents/screenshots/qa5-d1-home-375.png
```

## 23. [Low] Sample data  _(low severity: may not need its own ticket)_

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
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7
```

## 24. [Low] Advisory  _(low severity: may not need its own ticket)_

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
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7
```

## 25. [Low] Home lists only a few items  _(low severity: may not need its own ticket)_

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
- Run: 62c60a23-1fb8-4941-9366-866125b8a8a7
- Requirements: Calm home

**Evidence.**
- documents/screenshots/final-d1-home-1440.png
```
