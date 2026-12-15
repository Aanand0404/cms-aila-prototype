# CMS shared foundation: tokens, components and data

One foundation for all three directions (`/direction-1/`, `/direction-2/`, `/direction-3/`), so they differ only in structure and flow. See it live at `/foundation/`. User flows that drive the screens are in `documents/flows.md`.

```mermaid
flowchart TD
  T["Tokens: src/app/globals.css"] --> C["Components: src/kit/ui"]
  D["Sample data: src/kit/data"] --> S["DirectionShell"]
  C --> S
  A["Ask AILA: src/kit/assistant"] --> S
  R["Roles: src/kit/role"] --> S
  S --> D1["Direction 1: Calm Inbox"]
  S --> D2["Direction 2: Only the Change"]
  S --> D3["Direction 3: Morning Briefing"]
```

## 1. Tokens (`src/app/globals.css`)

Source: `abhay-airefined/AUFI`, branch `dev`, `src/app/globals.css` (read 14/12/2026). Values are kept as AUFI has them; only three text colours were darkened because the AUFI value failed WCAG 2.2 AA (4.5:1) on the AUFI background. Light is the default; dark uses `[data-theme="dark"]` on `<html>`.

### Colour (light)

| Token (Tailwind class) | Value | Use | AUFI source |
|---|---|---|---|
| `bg` | #FBFAF7 | Page background | background |
| `surface` | #FFFFFF | Cards, panels, rows | card |
| `surface-2` | #F7F9F4 | Panel headers, context bars | elevated |
| `tint` | #F0F4EC | Hover, selected row, icon tiles | hover-card |
| `line` | #E3E7E0 | All borders and dividers | border |
| `primary` | #426650 | The one solid button, links, focus ring | accent |
| `primary-hover` | #34543F | Primary hover | hover-accent |
| `forest` | #192E27 | Dark brand surface (sidebar in Direction 1 only) | sidebar |
| `heading` | #29362E | Headings | text-primary |
| `body` | #3A463F | Body copy | (between primary and secondary) |
| `muted` | #5F6B63 | Meta text, 5.3:1 | text-secondary #737E75, darkened |
| `danger` | #B4493F | Critical status, destructive text | error |
| `warning` | #8A6326 | Attention status text, 4.9:1 (dot #C29443) | warning, darkened for text |
| `info` | #4A6E8A | Information status text, 4.7:1 (dot #638FB1) | info, darkened for text |
| `lilac` | #6E5592 | Intake / draft accents (dot #8B7AB5) | intake |

Rule: colour is restrained. Green appears on one solid button per screen, links and focus. Status colours appear only as a dot next to a word.

### Type

AUFI pairs a serif display face with a system sans. Display: Georgia. Body: Segoe UI, system-ui.

| Class | Size / line height | Use |
|---|---|---|
| `text-display` | 40 / 48 | Landing title only |
| `text-h1` | 30 / 38 | Page title (one per screen) |
| `text-h2` | 22 / 30 | Section title |
| `text-h3` | 18 / 26 | Panel and card titles |
| `text-lead` | 16 / 24 | Intro sentence, briefing memo |
| `text-copy` | 14 / 21 | Default body |
| `text-meta` | 12 / 16 | One meta line per row, labels |

### Spacing, radius, elevation, widths

- Spacing: Tailwind 4px scale. Page padding 24 (`px-6`), section gaps 40 to 56 (`py-10` to `py-14`), row padding 16. Prefer more white space over more dividers.
- Radius: `rounded-ctl` 6 (inputs, buttons), `rounded-card` 10 (cards, rows), `rounded-panel` 12 (panels, dialogs).
- Elevation: `shadow-card` 0 2px 5px rgba(0,0,0,.04) for cards; `shadow-raised` 0 8px 30px rgba(25,46,39,.10) for panels, dialogs and menus only. Scrim is forest at 25% with a blur, as in AILA.
- Widths: `max-w-page` 1200, `max-w-read` 680 (memos, forms, detail text), `max-w-panel` 490 (Ask AILA and side panels, as in AILA).

## 2. Components (`src/kit`)

| Component | File | Rules |
|---|---|---|
| Button, ButtonLink, IconButton | `ui/Button.tsx` | `primary` is the only solid style; one per screen. `secondary` (outline), `ghost` (text) and `danger` (red text, not solid) are quiet. Icon buttons need a label (tooltip and aria-label). |
| Status, StatusPill | `ui/Status.tsx` | Word plus dot, never colour alone. Tones: positive, attention, critical, info, neutral. |
| ListRow, RowList | `ui/ListRow.tsx` | Title, one meta line, one status, one optional fact. No row buttons; the row is the link. |
| SidePanel | `ui/SidePanel.tsx` | Right slide-over for details on demand: focus trap, Esc closes, focus returns. One primary in its footer. |
| ConfirmDialog | `ui/Dialog.tsx` | For Return and destructive actions; optional reason field. |
| Toasts | `ui/Toast.tsx` | `useToast().success / error`; polite live region; auto-dismiss. |
| EmptyState, ErrorState, SkeletonTable | `ui/States.tsx` | Real states: empty explains and offers one next step; error offers Retry. |
| UploadBox | `ui/UploadBox.tsx` | Drag and drop or browse, type and size validation, per-file progress, retry. |
| DataTable, Field, MoreMenu, Pill | `ui/*` | Tables for Users and imports; form fields with labels and errors; overflow menu for secondary actions. |
| GlobalSearch | `shell/GlobalSearch.tsx` | The only search: students, companies and contracts in one combobox. Lists filter; they do not add a second search. |
| PrototypeMenu | `shell/PrototypeMenu.tsx` | The one discreet "Sample data" menu: role (Admin or SAT) and theme. Replaces the role switcher, theme toggle and inert Loading/Empty/Error bar. |
| DirectionShell | `shell/DirectionShell.tsx` | Providers plus the Ask AILA panel and skip link. Every direction wraps its layout in it. |
| Ask AILA | `assistant/*` | Moved unchanged in behaviour from Option A: right slide-over, History, New conversation, context bar, suggested prompts, composer. `base.ts` reads the direction from the URL so links stay inside it. |
| AdminOnly, useRole | `role/*` | Roles unchanged: both roles approve everything; SATs see all records; only Admins see Users and settings (SATs are redirected). |

## 3. Shared sample data (`src/kit/data`)

One fictional dataset used by every direction: `sample.ts` (students, companies, contracts, variations, approvals, compliance documents, users; `TODAY` is 04/12/2026), `cms.ts` (extra CMS fields), `tasks.ts` (urgency-sorted "needs you" list), `assessments.ts` (AILA pre-assessment and recommended action per approval), `history.ts` (record timelines with a last-visit marker), `store.ts` (session changes such as approve and return). It is labelled "Sample data" once: on the prototype menu in the header (and the landing page intro), never per screen.

## 4. Chrome rules for every direction

1. One search (GlobalSearch or, in Direction 3, the command palette that uses `searchIndex`).
2. One prototype menu, top right, quiet.
3. One solid primary button per screen.
4. No duplicated facts: a row shows at most title, one meta line, one status and one fact.
5. Use `?state=loading|empty|error` on list pages to preview states (handled by `useMockLoad`), not an on-screen bar.
