# Jira defects, awaiting triage

7 prepared, 3 at Medium severity or above.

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
- Run: cfe79993-1044-4b22-b5d1-8bbc40130a45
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
- Run: cfe79993-1044-4b22-b5d1-8bbc40130a45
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
- Run: cfe79993-1044-4b22-b5d1-8bbc40130a45
- Requirements: Phone should not break
```

## 4. [Low] Title and actions layout  _(low severity: may not need its own ticket)_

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
- Run: cfe79993-1044-4b22-b5d1-8bbc40130a45
- Requirements: Existing page (not changed by mission)

**Evidence.**
- documents/screenshots/record-phone-375.png
```

## 5. [Low] Count items on Needs you today  _(low severity: may not need its own ticket)_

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
- Run: cfe79993-1044-4b22-b5d1-8bbc40130a45
- Requirements: Calm uncluttered screens, one primary action

**Evidence.**
- documents/screenshots/qa5-d1-after-escape-375.png
```

## 6. [Low] Read the greeting date  _(low severity: may not need its own ticket)_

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
- Run: cfe79993-1044-4b22-b5d1-8bbc40130a45
- Requirements: Sample data clarity

**Evidence.**
- documents/screenshots/qa5-d1-home-375.png
```

## 7. [Low] Home lists only a few items  _(low severity: may not need its own ticket)_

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
- Run: cfe79993-1044-4b22-b5d1-8bbc40130a45
- Requirements: Calm home

**Evidence.**
- documents/screenshots/final-d1-home-1440.png
```
