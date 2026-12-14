# Defects

7 defect(s) grouped from the failing checks. Root causes are labelled **confirmed** or **hypothesis**; a hypothesis has not been established from the evidence.

## D-001 · Critical · Open a company record

- Occurrences: 1 (unlabelled)
- Pages: /direction-3/companies/?id=c2 (also c3 c6)
- Requirements: Find and update a company record
- Root cause (hypothesis): Not established. A tester suggested: Cause: useStore selector in src/d3/records/companies/CompanyRecord.tsx line 20 returns a new array from .filter() each render, so the store loops. Select the stable s.contracts then filter with useMem
- Evidence: documents/screenshots/qa5-d3-company-crash-1440.png

## D-002 · Critical · Open a contract record

- Occurrences: 1 (unlabelled)
- Pages: /direction-3/contracts/?id=k4 (also k5 k12)
- Requirements: Check expiring contracts
- Root cause (hypothesis): Not established. A tester suggested: Same cause: ContractRecord.tsx lines 16 and 17 and ContractsScreen.tsx line 39 use selectors that build new arrays. Fix the same way
- Evidence: documents/screenshots/qa5-d3-company-crash-1440.png

## D-003 · Critical · Open at 375px

- Occurrences: 1 (unlabelled)
- Pages: /direction-3/companies/?id=c2
- Requirements: Phone should not break
- Root cause (hypothesis): Not established. A tester suggested: Fixed by the same selector fix
- Evidence: none

## D-004 · Low · Title and actions layout

- Occurrences: 1 (unlabelled)
- Pages: /option-a/contracts/?id=k1
- Requirements: Existing page (not changed by mission)
- Root cause (hypothesis): Not established. A tester suggested: Stack action buttons under title below 640px (pre-existing, outside mission scope)
- Evidence: documents/screenshots/record-phone-375.png

## D-005 · Low · Count items on Needs you today

- Occurrences: 1 (unlabelled)
- Pages: /direction-1/
- Requirements: Calm uncluttered screens, one primary action
- Root cause (hypothesis): Not established. A tester suggested: Show top 5 with a "See all 14" link
- Evidence: documents/screenshots/qa5-d1-after-escape-375.png

## D-006 · Low · Read the greeting date

- Occurrences: 1 (unlabelled)
- Pages: /direction-1/ home
- Requirements: Sample data clarity
- Root cause (hypothesis): Not established. A tester suggested: Pin the sample date once in the Sample data menu or use the live date
- Evidence: documents/screenshots/qa5-d1-home-375.png

## D-007 · Low · Home lists only a few items

- Occurrences: 1 (unlabelled)
- Pages: /direction-1/
- Requirements: Calm home
- Root cause (hypothesis): Not established. A tester suggested: Show top 5 with See all 14
- Evidence: documents/screenshots/final-d1-home-1440.png
