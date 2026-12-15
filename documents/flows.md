# CMS user flows (Admin and Strategic Advisor)

Written 14/12/2026, before any screen was designed. Every screen in the three directions must serve one of these flows. Source: the client's discovery answers (top tasks, roles, success metric).

## Who and what

| Role | Who | Can approve | Sees records | Sees Users and settings |
| --- | --- | --- | --- | --- |
| Admin (University Admin) | Aid A View staff who run the placement programme | Everything | Everyone's | Yes |
| SAT (Strategic Advisor) | Aid A View staff who manage company relationships | Everything | Everyone's | No, never reachable |

Roles and permissions are unchanged from the current CMS. Both roles share the same top three tasks; the Admin has one extra flow (people and access).

## Rules every flow follows

1. One primary action per screen (one solid green button). Everything else is a quiet secondary or sits in a More menu.
2. Show only what the decision needs. Full detail is one click away, never on the first screen.
3. Status is always a word plus a dot, never colour alone.
4. One search box. Ask AILA stays a right slide-over, opened from the header, closed with Esc.

## Flow 1 (Admin and SAT): approve or return a contract or variation

Goal: clear the approvals waiting on me, safely, without reading the whole contract each time.

```mermaid
flowchart LR
  A["Home: '4 approvals need you'"] --> B[Open first approval]
  B --> C["See the change only: standard vs proposed"]
  C --> D{Acceptable?}
  D -- Yes --> E[Approve]
  D -- No --> F[Return with a reason]
  E --> G[Toast + next item opens]
  F --> G
  G --> H{Queue empty?}
  H -- No --> C
  H -- Yes --> I["Empty state: 'All clear'"]
```

| Step | What the user needs to see | Primary action |
| --- | --- | --- |
| 1. Home | Count of approvals waiting, the most urgent first | Review approvals |
| 2. Approval | Instrument, company, the one clause that deviates: standard position vs proposed deviation | Approve |
| 3. Return | Reason box (minimum 10 characters), confirm dialog | Return to submitter |
| 4. Done | Toast "Approved: VR-031", next item loads; empty state when the queue is clear | Back to home |

Edge cases: an item waiting on a higher tier is shown separately, read-only. A failed save shows an error toast that stays until closed, and the item stays in the queue.

## Flow 2 (Admin and SAT): check expiring contracts and compliance gaps

Goal: know what will lapse in the next 60 days and chase the right person before it does.

```mermaid
flowchart LR
  A[Home] --> B["'3 contracts end within 60 days'"]
  A --> C["'7 compliance gaps'"]
  B --> D[Contract record]
  C --> E[Compliance list, soonest first]
  E --> F[Student or company record]
  D --> G["Start variation (extend end date)"]
  F --> H[Upload the missing document]
  H --> I[Toast + gap closes]
```

| Step | What the user needs to see | Primary action |
| --- | --- | --- |
| 1. Home | Two numbers only: contracts ending within 60 days, compliance gaps (missing, expired, expiring within 30 days) | Open the most urgent |
| 2. List | Name, what is missing or ending, days left, status word plus dot | Open the record |
| 3. Record | What is due and when; the rest of the record on demand | Upload document, or Start variation |
| 4. Upload | Drop zone, per-file progress, retry on failure | Upload |

## Flow 3 (Admin and SAT): find and update a student or company record

Goal: get to one record in seconds and change one thing.

```mermaid
flowchart LR
  A["Search (one box, any screen)"] --> B[Results: students and companies]
  B --> C[Record]
  C --> D["What changed since my last visit"]
  C --> E[Edit details in side panel]
  E --> F[Save]
  F --> G[Toast + timeline entry]
```

| Step | What the user needs to see | Primary action |
| --- | --- | --- |
| 1. Search | One search in the header (or Ctrl+K in Direction 3), matching name or email | Open result |
| 2. Record | Name, status, current contract, compliance; timeline and changes since last visit | Edit details |
| 3. Edit | Side panel with only the editable fields, validation inline | Save changes |
| 4. Done | Toast, the change appears at the top of the timeline | None |

## Flow 4 (Admin only): manage people and access

Goal: invite a colleague, change a role or suspend access. SATs never see this flow: the Users entry is not rendered for them and the Users route shows "You do not have access" if typed in.

```mermaid
flowchart LR
  A[Users] --> B[Invite user]
  B --> C["Name, email, role"]
  C --> D[Send invite]
  A --> E[User row]
  E --> F["Change role or Suspend (confirm dialog)"]
```

## Top three flows per role

| Rank | Admin | SAT |
| --- | --- | --- |
| 1 | Approve or return a contract or variation (Flow 1) | Approve or return a contract or variation (Flow 1) |
| 2 | Check expiring contracts and compliance gaps (Flow 2) | Check expiring contracts and compliance gaps (Flow 2) |
| 3 | Find and update a student or company record (Flow 3) | Find and update a student or company record (Flow 3) |
| Extra | Manage people and access (Flow 4) | Not available |

## How each direction serves the flows

| Flow | Direction 1: Calm Inbox | Direction 2: Only the Change | Direction 3: Morning Briefing |
| --- | --- | --- | --- |
| 1. Approve | Inbox item, then split review: document left, decision right | One-at-a-time queue showing only the redline and AILA's recommendation | Inline Approve in the briefing memo, or Ctrl+K "approvals" |
| 2. Expiring and gaps | Inbox sorted by urgency, list and detail split view | Record opens on "what changed and what is due" | Briefing paragraph with an inline table and actions |
| 3. Find and update | Header search, list and detail split view, side panel edit | Record shows changes since last visit first, details on demand | Ctrl+K palette, context links, Ask AILA returns actionable tables |
