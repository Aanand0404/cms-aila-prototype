# CMS redesign prototype: three directions, one foundation

Clickable prototype of the Aid A View CMS in AILA's theme. Three design directions share one set of tokens, components and sample data so they can be compared fairly. All data is sample data.

- `/`: landing page comparing the three directions
- `/direction-1/` Calm Inbox, `/direction-2/` Only the Change, `/direction-3/` Morning Briefing
- `/foundation/`: the shared tokens and components, live

## Edit
- User flows: `documents/flows.md`. Tokens and components: `documents/design-system.md`.
- Tokens: `src/app/globals.css`. Shared components: `src/kit/ui/`, shell (search, prototype menu): `src/kit/shell/`, Ask AILA: `src/kit/assistant/`, roles: `src/kit/role/`.
- Sample data: `src/kit/data/`.
- Each direction lives in `src/app/direction-N/` and wraps its layout in `DirectionShell`.
- Make a change, commit it and push to `main`.

## How changes go live
Every push to `main` runs `.github/workflows/deploy.yml`: it builds the static export and publishes it to GitHub Pages at
`https://aanand0404.github.io/cms-aila-prototype/` (the landing page is at the root). Progress shows in the repo's Actions tab.

One-off set-up (two steps):
1. In this repo, create `.github/workflows/deploy.yml` with the contents of `deploy-workflow/deploy.yml` (GitHub web editor: Add file, Create new file, then type the path). It is stored in `deploy-workflow/` because the connection used to create this repo cannot write into `.github/workflows`. If you clone the full project .zip, the file is already in place.
2. Go to Settings, Pages, and set Source to **GitHub Actions** (the workflow also tries to do this itself).

## Run locally
```bash
npm install
npm run dev          # http://localhost:3000
```
To test the static site that is published:
```bash
npm run build        # writes ./out
npm run serve        # http://localhost:3000
```
The Pages build sets `BASE_PATH=/cms-aila-prototype`; locally it is empty.

## How to run locally on Windows

1. Install Node.js LTS from https://nodejs.org (choose the Windows installer, accept the defaults).
2. Open PowerShell in the project folder and run `npm install`.
3. Run `npm run dev`.
4. Open http://localhost:3000 in your browser.

To publish a static copy, run `npm run build`, then drag the `out` folder (or `out.zip` unzipped) onto https://app.netlify.com/drop. No settings are needed.

## Deploy to Netlify or Vercel
The export is host-agnostic: it uses no base path by default, so it works at the root of any static host. Only the GitHub Pages workflow sets `BASE_PATH=/cms-aila-prototype`. Every route is exported as `folder/index.html` (`trailingSlash: true`), the home page is `out/index.html` and unknown addresses use `out/404.html`.

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output / publish folder | `out` |
| Node version | 20 or later |

- **Netlify, drag and drop:** run `npm install && npm run build`, then drag the `out/` folder onto https://app.netlify.com/drop.
- **Netlify, connect the repo:** Add new site, Import from Git, pick the repo. `netlify.toml` already sets the build command, the `out` publish folder and the 404 fallback (`public/_redirects` is copied into `out/` too).
- **Vercel:** Add New Project, import the repo. `vercel.json` sets the build command, `outputDirectory: "out"`, `trailingSlash: true` and `cleanUrls: false`. Framework preset can stay on Next.js or Other.
- **Any static server or preview:** serve the contents of `out/` at the site root (`npm run serve`). Do not serve the project folder or `public/`.
- **GitHub Pages:** `BASE_PATH=/cms-aila-prototype npm run build` (the workflow does this).

## Zip
`npm run zip` creates `cms-aila-prototype.zip` (source only).

## Notes
- `next.config.ts` uses `output: "export"`, `trailingSlash: true` and unoptimised images, as GitHub Pages needs.
- Detail pages use `?id=` links (for example `/direction-1/contracts/?id=k2`), so every link works on a static host.
- Unknown addresses show the 404 page (`src/app/not-found.tsx`, built as `404.html`).
