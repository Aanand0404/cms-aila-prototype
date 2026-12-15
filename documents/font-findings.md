# AILA dev font findings (15/12/2026)

## Method

1. Fetched AILA dev's deployed page and its 11 CSS chunks from https://ailadev-uk.airefined.net (`/_next/static/css/*.css`, 873 KB in total). This is the real CSS the site loads, not a screenshot.
2. Read the repo equivalent through the GitHub connector: `abhay-airefined/AUFI`, branch `dev`: `src/app/layout.tsx` (loads `./fonts/GeistVF.woff` with `next/font/local` as `--font-geist-sans`), `src/app/globals.css` (`body { font-family: 'Segoe UI', var(--font-geist-sans), Arial, ... }`) and `src/styles/aila/*` (the workspace layer).
3. Built a probe page with AILA's own workspace markup (`.aila-ws > .app-shell`, sidebar, topbar, table, card, badge, toast), linked AILA's 11 stylesheets in page order, and read `getComputedStyle` in Chromium. Script output is reproduced below.

## Loaded font files (`@font-face` in AILA's CSS)

| Family | File | Display | Weights | Used by |
| --- | --- | --- | --- | --- |
| geistSans | `/_next/static/media/4473ecc91f70f139-s.p.woff` (preloaded) | swap | 100 to 900 | page `body` fallback only, outside the workspace |
| geistSans Fallback | `local("Arial")`, size-adjust 107.19%, ascent 85.83%, descent 20.52%, line-gap 9.33% | n/a | n/a | metric fallback |
| geistMono | `/_next/static/media/463dafcda517f24f-s.p.woff` | swap | 100 to 900 | code only |

There is **no `@font-face` for "Geist Variable"**, the first family in the workspace stack. On the probe page `document.fonts` reported geistSans as `unloaded`: the workspace never downloads a web font. On Windows it renders **Segoe UI**; on other systems the system UI face.

## Computed styles in the AILA workspace (Chromium)

| Role (AILA selector) | Family | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- | --- |
| Workspace root `:where(.aila-ws)` | "Geist Variable", "Segoe UI", system-ui, sans-serif | 14px | 400 | 21.7px (1.55) | normal |
| Page title `.topbar-location h1` | same | 28px | 630 | 33.04px (1.18) | -0.98px (-0.035em) |
| Detail heading `.tp-detail-heading h3` | same | 22px | 610 | 1.2 | normal |
| Section tier (6 rules) | same | 18px | 600 | 1.4 | normal |
| Large figure `.val-working-panel>strong` | same | 36px | 580 | 1.15 | -0.04em |
| Sidebar nav `.ws-nav-button` | same | 13px | 520 | 20.15px | normal |
| Nav count `.ws-nav-count` | same | 12px | 520 | 18.6px | normal |
| Button `.button` | same | 12px | 540 | 18.6px | normal |
| Table head `th` | same | 10px | 500 | 15.5px | 0.45px |
| Table name cell `.cd-client-name` | same | 13px | 620 | 22.1px | normal |
| Table cell `td` | same | 12px | 400 | 20.4px | normal |
| Meta text, toast | same | 12px | 400 | 18.6px | normal |
| Badge `.badge` | same | 11px | 530 | 17.05px | normal |
| Card heading `.ms-card-heading h2` | "Segoe UI", Arial, sans-serif | 14px | 600 | 20.3px | -0.1px |

## What changed in the CMS (src/kit/theme/typography.css)

| Token | Before | After (AILA source) |
| --- | --- | --- |
| `--font-sans` | "Segoe UI", "Segoe UI Variable", system-ui, -apple-system, Arial | "Geist Variable", "Segoe UI", system-ui, sans-serif (`--ui-font`) |
| `--font-display` (h1, h2) | Georgia serif, weight 400 | same as `--font-sans` (AILA has no serif headings in the workspace) |
| `--font-weight-medium` | 500 | 520 (nav and label weight) |
| body | 14px / 21px | 14px / 1.55 (21.7px) |
| `--text-meta` | 12 / 16px | 12 / 18.6px |
| `--text-copy` | 14 / 21px | 14 / 21.7px |
| `--text-lead` | 16 / 24px | 16 / 24px (unchanged, AILA 16px/1.5) |
| `--text-h3` | 18 / 26px | 18 / 25.2px, weight 600 |
| `--text-h2` | 22 / 30px | 22 / 26.4px, weight 610 |
| `--text-h1` | 30 / 38px | 28 / 33.04px, weight 630, -0.035em |
| `--text-display` | 40 / 48px | 36 / 41.4px, weight 580, -0.04em |

Loading: exactly as AILA's workspace (local faces, no web font), so the static export has nothing extra to serve and nothing swaps. Measured CLS on all 10 "after" pages: 0.

## Limits

- Screenshots are taken in a Linux Chromium without Segoe UI, so `system-ui` resolves to Noto Sans there. On Windows (the user's Edge) both AILA dev and the CMS render Segoe UI with the same weights.
- Weights 520, 610 and 630 are variable-axis values. On static Segoe UI the browser rounds them up to Semibold (600) or Bold (700), exactly as it does on AILA dev.
- Option A's own explicit utilities (for example `font-bold`, `leading-[35px]` on its h1) still win over the base layer, by design.
