# Defects

6 defect(s) grouped from the failing checks. Root causes are labelled **confirmed** or **hypothesis**; a hypothesis has not been established from the evidence.

## D-001 · Medium · List state buttons change the page

- Occurrences: 1 (unlabelled)
- Pages: Prototype bar: List state (Loading, Empty, Error)
- Requirements: Loading, empty and error states
- Root cause (hypothesis): Not established. A tester suggested: Connect the list-state control to the lists, or remove it. I did not check whether it was already inert before this mission
- Evidence: documents/screenshots/qa/contracts-error-1440.png

## D-002 · Medium · One search per screen

- Occurrences: 1 (unlabelled)
- Pages: Students
- Requirements: AC-2, fewer borders and words
- Root cause (hypothesis): Not established. A tester suggested: Keep one search; hide the top bar search on pages that have their own
- Evidence: documents/screenshots/qa/ask-aila-1440.png

## D-003 · Low · axe-core with all rules, including best practice

- Occurrences: 1 (unlabelled)
- Pages: All routes
- Requirements: AC-4, Success metric: 0 axe violations of any severity
- Root cause (hypothesis): Not established. A tester suggested: Put the top bar inside a <header> landmark (or the bell link inside the nav or main landmark)
- Evidence: documents/screenshots/qa/ask-aila-1440.png

## D-004 · Low · axe all rules on the login page

- Occurrences: 1 (unlabelled)
- Pages: /option-a/login/
- Requirements: AC-4, Success metric: 0 axe violations of any severity
- Root cause (hypothesis): Not established. A tester suggested: Make the login panel a div or section, not a second main; give the login page an h1 at phone width
- Evidence: documents/screenshots/qa/login-1440.png

## D-005 · Low · Top bar under the prototype bar

- Occurrences: 1 (unlabelled)
- Pages: Students (scrolled)
- Requirements: AC-2
- Root cause (hypothesis): Not established. A tester suggested: Offset the sticky top bar by the prototype bar height
- Evidence: documents/screenshots/qa/ask-aila-1440.png

## D-006 · Low · Title and actions layout

- Occurrences: 1 (unlabelled)
- Pages: /option-a/contracts/?id=k1
- Requirements: Existing page (not changed by mission)
- Root cause (hypothesis): Not established. A tester suggested: Stack action buttons under title below 640px (pre-existing, outside mission scope)
- Evidence: documents/screenshots/record-phone-375.png
