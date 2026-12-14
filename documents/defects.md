# Defects

5 defect(s) grouped from the failing checks. Root causes are labelled **confirmed** or **hypothesis**; a hypothesis has not been established from the evidence.

## D-001 · Low · Change line reads in plain words

- Occurrences: 1 (unlabelled)
- Pages: /option-a/approvals/
- Requirements: Design 2, Design 6
- Root cause (hypothesis): Not established. A tester suggested: Show 'End date: as issued' or drop the label and say 'Was as issued, now +8 weeks'
- Evidence: documents/screenshots/qa2-list-1440.png

## D-002 · Low · Empty list state shows the short empty message

- Occurrences: 1 (unlabelled)
- Pages: /option-a/approvals/?state=empty
- Requirements: Design 6
- Root cause (hypothesis): Not established. A tester suggested: Read the list-state value in page.tsx and show the empty message for 'empty'
- Evidence: documents/screenshots/qa2-empty-1440.png

## D-003 · Low · Loading and Error list states render

- Occurrences: 1 (unlabelled)
- Pages: /option-a/approvals/?state=loading
- Requirements: Design 6
- Root cause (hypothesis): Not established. A tester suggested: Add skeleton rows and a short error with Retry, reusing kit States
- Evidence: documents/screenshots/qa2-empty-1440.png

## D-004 · Low · Badge matches the visible count

- Occurrences: 1 (unlabelled)
- Pages: /option-a/approvals/
- Requirements: Design 5
- Root cause (hypothesis): Not established. A tester suggested: Count only 'Waiting on you' items in the sidebar badge
- Evidence: documents/screenshots/qa2-list-1440.png

## D-005 · Low · Title and actions layout

- Occurrences: 1 (unlabelled)
- Pages: /option-a/contracts/?id=k1
- Requirements: Existing page (not changed by mission)
- Root cause (hypothesis): Not established. A tester suggested: Stack action buttons under title below 640px (pre-existing, outside mission scope)
- Evidence: documents/screenshots/record-phone-375.png
