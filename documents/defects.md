# Defects

25 defect(s) grouped from the failing checks. Root causes are labelled **confirmed** or **hypothesis**; a hypothesis has not been established from the evidence.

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

## D-004 · High · Loading

- Occurrences: 1 (unlabelled)
- Pages: /direction-1/notifications/?state=loading
- Requirements: Loading state
- Root cause (hypothesis): Not established. A tester suggested: Remove aria-label or aria-busy from the non-semantic element in the loading list (give it role=list or use a div with role=status)
- Evidence: documents/screenshots/ux-notif-state-loading-1440.png

## D-005 · High · Overflow

- Occurrences: 1 (unlabelled)
- Pages: /direction-1/
- Requirements: No sideways scroll at 375px
- Root cause (hypothesis): Not established. A tester suggested: Add min-w-0 to the table section and its grid or flex parents so the wrapper scrolls instead of the page
- Evidence: documents/screenshots/ux-dash-375-overflow.png

## D-006 · Medium · Rows readable

- Occurrences: 1 (unlabelled)
- Pages: /direction-3/approvals/
- Requirements: Phone secondary
- Root cause (hypothesis): Not established. A tester suggested: Wrap titles and move status below
- Evidence: documents/screenshots/ux-d3-approvals-375.png

## D-007 · Medium · SAT view

- Occurrences: 1 (unlabelled)
- Pages: /direction-1/approvals/
- Requirements: Admins and SATs can approve
- Root cause (hypothesis): Not established. A tester suggested: Exclude items submitted by the viewer from their queue
- Evidence: documents/screenshots/ux-d1-sat-approvals-1440.png

## D-008 · Medium · List-state buttons (Loading, Empty, Error) change nothing

- Occurrences: 1 (unlabelled)
- Pages: Dashboard, Contracts, Approvals, Students
- Requirements: none recorded
- Root cause (hypothesis): Not established. A tester suggested: Connect the buttons to the lists or remove them
- Evidence: none

## D-009 · Medium · SAT sees own submission

- Occurrences: 1 (unlabelled)
- Pages: Direction 1 approvals
- Requirements: none recorded
- Root cause (hypothesis): Not established. A tester suggested: Exclude viewer submissions from SAT queue
- Evidence: documents/screenshots/ux-d1-sat-approvals-1440.png

## D-010 · Low · Change line reads in plain words

- Occurrences: 1 (unlabelled)
- Pages: /option-a/approvals/
- Requirements: Design 2, Design 6
- Root cause (hypothesis): Not established. A tester suggested: Show 'End date: as issued' or drop the label and say 'Was as issued, now +8 weeks'
- Evidence: documents/screenshots/qa2-list-1440.png

## D-011 · Low · Empty list state shows the short empty message

- Occurrences: 1 (unlabelled)
- Pages: /option-a/approvals/?state=empty
- Requirements: Design 6
- Root cause (hypothesis): Not established. A tester suggested: Read the list-state value in page.tsx and show the empty message for 'empty'
- Evidence: documents/screenshots/qa2-empty-1440.png

## D-012 · Low · Loading and Error list states render

- Occurrences: 1 (unlabelled)
- Pages: /option-a/approvals/?state=loading
- Requirements: Design 6
- Root cause (hypothesis): Not established. A tester suggested: Add skeleton rows and a short error with Retry, reusing kit States
- Evidence: documents/screenshots/qa2-empty-1440.png

## D-013 · Low · Badge matches the visible count

- Occurrences: 1 (unlabelled)
- Pages: /option-a/approvals/
- Requirements: Design 5
- Root cause (hypothesis): Not established. A tester suggested: Count only 'Waiting on you' items in the sidebar badge
- Evidence: documents/screenshots/qa2-list-1440.png

## D-014 · Low · Loading skeleton

- Occurrences: 1 (unlabelled)
- Pages: /direction-1/?state=loading
- Requirements: Empty/loading/error states work
- Root cause (hypothesis): Not established. A tester suggested: Hide the count while loading
- Evidence: documents/screenshots/ux-d1-home-loading-1440.png

## D-015 · Low · Error state

- Occurrences: 1 (unlabelled)
- Pages: /direction-1/approvals/?state=error
- Requirements: Empty/loading/error states work
- Root cause (hypothesis): Not established. A tester suggested: Hide counts in the error state
- Evidence: documents/screenshots/ux-d1-approvals-error-1440.png

## D-016 · Low · Empty state

- Occurrences: 1 (unlabelled)
- Pages: /direction-1/contracts/?state=empty
- Requirements: Empty/loading/error states work
- Root cause (hypothesis): Not established. A tester suggested: Hide the total when empty
- Evidence: documents/screenshots/ux-d1-contracts-empty-1440.png

## D-017 · Low · Search placeholder fits

- Occurrences: 1 (unlabelled)
- Pages: /direction-2/
- Requirements: none recorded
- Root cause (hypothesis): Not established. A tester suggested: Shorten placeholder or widen the box
- Evidence: documents/screenshots/ux-d2-home-error-1440.png

## D-018 · Low · Student field and truncation

- Occurrences: 1 (unlabelled)
- Pages: /direction-3/contracts/?id=k12
- Requirements: none recorded
- Root cause (hypothesis): Not established. A tester suggested: Show a dash for no student and allow wrapping
- Evidence: documents/screenshots/ux-d3-k12-1440.png

## D-019 · Low · Menu closes after choice

- Occurrences: 1 (unlabelled)
- Pages: /direction-1/approvals/
- Requirements: none recorded
- Root cause (hypothesis): Not established. A tester suggested: Close the menu on role choice
- Evidence: documents/screenshots/ux-d1-sat-approvals-1440.png

## D-020 · Low · Compare with user mockup

- Occurrences: 1 (unlabelled)
- Pages: /direction-1/approvals/
- Requirements: Design system: AILA dev
- Root cause (hypothesis): Not established. A tester suggested: Decide whether to adopt the mockup row layout
- Evidence: documents/screenshots/ux-d1-nav-collapsed-1440.png

## D-021 · Low · Count items on Needs you today

- Occurrences: 1 (unlabelled)
- Pages: /direction-1/
- Requirements: Calm uncluttered screens, one primary action
- Root cause (hypothesis): Not established. A tester suggested: Show top 5 with a "See all 14" link
- Evidence: documents/screenshots/qa5-d1-after-escape-375.png

## D-022 · Low · Read the greeting date

- Occurrences: 1 (unlabelled)
- Pages: /direction-1/ home
- Requirements: Sample data clarity
- Root cause (hypothesis): Not established. A tester suggested: Pin the sample date once in the Sample data menu or use the live date
- Evidence: documents/screenshots/qa5-d1-home-375.png

## D-023 · Low · Sample data

- Occurrences: 1 (unlabelled)
- Pages: Staff list in public JS chunk
- Requirements: none recorded
- Root cause (hypothesis): Not established. A tester suggested: Replace with fake address before sharing
- Evidence: none

## D-024 · Low · Advisory

- Occurrences: 1 (unlabelled)
- Pages: npm audit
- Requirements: none recorded
- Root cause (hypothesis): Not established. A tester suggested: Track Next.js upgrade
- Evidence: none

## D-025 · Low · Home lists only a few items

- Occurrences: 1 (unlabelled)
- Pages: /direction-1/
- Requirements: Calm home
- Root cause (hypothesis): Not established. A tester suggested: Show top 5 with See all 14
- Evidence: documents/screenshots/final-d1-home-1440.png
