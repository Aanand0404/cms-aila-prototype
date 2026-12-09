# CMS redesign prototype (Option A: AILA Classic)

Clickable prototype of the Aid A View CMS in AILA's theme, with the Ask AILA slide-over. All data is sample data. Option B is kept as it was.

## Edit
- Option A pages: `src/app/option-a/` (one folder per CMS page). Shared parts are in `_components/`, the Ask AILA panel in `_assistant/`.
- Sample data: `src/kit/data/` (`cms.ts`, `sample.ts`).
- Make a change, commit it and push to `main`.

## How changes go live
Every push to `main` runs `.github/workflows/deploy.yml`: it builds the static export and publishes it to GitHub Pages at
`https://aanand0404.github.io/cms-aila-prototype/` (Option A is at `/option-a/`). Progress shows in the repo's Actions tab.

One-off set-up: in the repo go to Settings, Pages, and set Source to **GitHub Actions** (the workflow also tries to do this itself).

## Run locally
```bash
npm install
npm run dev          # http://localhost:3000/option-a
```
To test the static site that is published:
```bash
npm run build        # writes ./out
npm run serve        # http://localhost:3000
```
The Pages build sets `BASE_PATH=/cms-aila-prototype`; locally it is empty.

## Zip
`npm run zip` creates `cms-aila-prototype.zip` (source only).
