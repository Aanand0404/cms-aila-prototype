# Defects

15 defect(s) grouped from the failing checks. Root causes are labelled **confirmed** or **hypothesis**; a hypothesis has not been established from the evidence.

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

## D-004 · Medium · List-state buttons (Loading, Empty, Error) change nothing

- Occurrences: 1 (unlabelled)
- Pages: Dashboard, Contracts, Approvals, Students
- Requirements: none recorded
- Root cause (hypothesis): Not established. A tester suggested: Connect the buttons to the lists or remove them
- Evidence: none

## D-005 · Medium · SAT sees own submission

- Occurrences: 1 (unlabelled)
- Pages: Direction 1 approvals
- Requirements: none recorded
- Root cause (hypothesis): Not established. A tester suggested: Exclude viewer submissions from SAT queue
- Evidence: documents/screenshots/ux-d1-sat-approvals-1440.png

## D-006 · Low · Change line reads in plain words

- Occurrences: 1 (unlabelled)
- Pages: /option-a/approvals/
- Requirements: Design 2, Design 6
- Root cause (hypothesis): Not established. A tester suggested: Show 'End date: as issued' or drop the label and say 'Was as issued, now +8 weeks'
- Evidence: documents/screenshots/qa2-list-1440.png

## D-007 · Low · Empty list state shows the short empty message

- Occurrences: 1 (unlabelled)
- Pages: /option-a/approvals/?state=empty
- Requirements: Design 6
- Root cause (hypothesis): Not established. A tester suggested: Read the list-state value in page.tsx and show the empty message for 'empty'
- Evidence: documents/screenshots/qa2-empty-1440.png

## D-008 · Low · Loading and Error list states render

- Occurrences: 1 (unlabelled)
- Pages: /option-a/approvals/?state=loading
- Requirements: Design 6
- Root cause (hypothesis): Not established. A tester suggested: Add skeleton rows and a short error with Retry, reusing kit States
- Evidence: documents/screenshots/qa2-empty-1440.png

## D-009 · Low · Badge matches the visible count

- Occurrences: 1 (unlabelled)
- Pages: /option-a/approvals/
- Requirements: Design 5
- Root cause (hypothesis): Not established. A tester suggested: Count only 'Waiting on you' items in the sidebar badge
- Evidence: documents/screenshots/qa2-list-1440.png

## D-010 · Low · Title and actions layout

- Occurrences: 1 (unlabelled)
- Pages: /option-a/contracts/?id=k1
- Requirements: Existing page (not changed by mission)
- Root cause (hypothesis): Not established. A tester suggested: Stack action buttons under title below 640px (pre-existing, outside mission scope)
- Evidence: documents/screenshots/record-phone-375.png

## D-011 · Low · Count items on Needs you today

- Occurrences: 1 (unlabelled)
- Pages: /direction-1/
- Requirements: Calm uncluttered screens, one primary action
- Root cause (hypothesis): Not established. A tester suggested: Show top 5 with a "See all 14" link
- Evidence: documents/screenshots/qa5-d1-after-escape-375.png

## D-012 · Low · Read the greeting date

- Occurrences: 1 (unlabelled)
- Pages: /direction-1/ home
- Requirements: Sample data clarity
- Root cause (hypothesis): Not established. A tester suggested: Pin the sample date once in the Sample data menu or use the live date
- Evidence: documents/screenshots/qa5-d1-home-375.png

## D-013 · Low · Sample data

- Occurrences: 1 (unlabelled)
- Pages: Staff list in public JS chunk
- Requirements: none recorded
- Root cause (hypothesis): Not established. A tester suggested: Replace with fake address before sharing
- Evidence: none

## D-014 · Low · Advisory

- Occurrences: 1 (unlabelled)
- Pages: npm audit
- Requirements: none recorded
- Root cause (hypothesis): Not established. A tester suggested: Track Next.js upgrade
- Evidence: none

## D-015 · Low · Home lists only a few items

- Occurrences: 1 (unlabelled)
- Pages: /direction-1/
- Requirements: Calm home
- Root cause (hypothesis): Not established. A tester suggested: Show top 5 with See all 14
- Evidence: documents/screenshots/final-d1-home-1440.png
