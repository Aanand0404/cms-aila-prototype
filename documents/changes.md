# CMS Option A: changes and contrast

## What changed
- Colours: only AILA dev tokens (AUFI `dev`, `src/app/globals.css`), defined in one place. No gradients, shadows or multi-coloured cards. Status is a word plus a small AILA status dot.
- Less clutter: one primary button per screen (New Contract on Dashboard), secondary actions in More, plain underline tabs, no decorative icons or nested cards.
- Fewer words: no page subtitles, shorter helper text, empty states and Ask AILA prompts.
- Accessibility: visible focus, labelled dialogs, focus trap and return in Ask AILA and dialogs, keyboard-reachable scrolling table, targets of at least 24px.
- Final QA fixes: top bar and phone bar are now `header` landmarks; login has a single `main` and a single `h1`.
- Unchanged: pages, routes, roles, Ask AILA slide-over, netlify.toml, vercel.json, _redirects.

## Contrast
| Foreground | Background | Ratio | Pass |
|---|---|---|---|
| Text #29362E | Page #FBFAF7 | 12.11 | Yes |
| Grey text #4A6853 | Card #FFFFFF | 6.18 | Yes |
| Grey text #4A6853 | Panel #F7F9F4 | 5.83 | Yes |
| Link #426650 | #FFFFFF | 6.47 | Yes |
| White on primary #426650 | #426650 | 6.47 | Yes |
| White on primary hover #34543F | #34543F | 8.45 | Yes |
| Error #B4493F | #FFFFFF | 5.30 | Yes |
| Field border #737E75 | #FFFFFF | 4.23 (3:1) | Yes |
| Sidebar text #E6EFE8 | #192E27 | 12.23 | Yes |
| Sidebar grey #B2C6B8 | #192E27 | 7.98 | Yes |
| Sidebar selected #E6EFE8 | #304C3E | 8.02 | Yes |
| Dark text #FFFFFF | #1A2520 | 15.80 | Yes |
| Dark grey #B8B8C0 | #1A2520 | 8.02 | Yes |
| Dark primary #6F9477 | #1A2520 | 4.65 | Yes |
| Dark button text #121A16 | #6F9477 | 5.21 | Yes |
| Dark error #FF5252 | #1A2520 | 4.95 | Yes |

AILA values that fail AA (#737E75 text 4.05, #E3E7E0 borders 1.25, #C29443 and #638FB1 text, white on #6F9477 3.4) are replaced by the AILA colours above, or used only as status dots beside a word.
