# Root cause: "Directory listing for /" on the EnsembleOn preview

**Date:** 09/12/2026 | **Project:** cms-aila-prototype | **Impact:** preview showed a file listing instead of the app; no data affected.

## What happened
The preview root showed "Directory listing for /" with only `_next/`, `404/`, `404.html` and the icons `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`. There was no `index.html` and no `option-a/` folder, so the static server fell back to listing the folder.

## Why
- The source is not at fault. A clean `npm run build` of the repository produces `out/index.html`, `out/option-a/index.html` and a `folder/index.html` for each of the 17 routes, with no absolute asset paths.
- The listing's contents match an empty Next.js starter export (default icons, only the not-found route), not this project (its `public/` holds only `.nojekyll`). The preview was therefore serving a stale or wrong `out/` folder from the starter, not the project's export.
- Contributing weakness: the build was never checked for `index.html` before publishing, and a plain file server lists a directory when `index.html` is missing instead of failing.

## Fix
- `next.config.ts`: `output: "export"` and `trailingSlash: true` kept. `basePath` and `assetPrefix` now come from `BASE_PATH` (empty by default, `/cms-aila-prototype` only for GitHub Pages; a missing leading slash or trailing slash is normalised).
- Landing page `out/index.html` now links to Option A and every main Option A page.
- Added `netlify.toml`, `vercel.json` and `public/_redirects` (404 fallback to `404.html`), plus a README deploy section: build `npm run build`, output folder `out`.

## Prevention
1. Deploy only the `out/` folder produced by the current commit's build, and replace the whole preview folder each time.
2. Add a post-build gate: fail the deploy if `out/index.html` or `out/option-a/index.html` is missing.
3. Smoke test the live root after each deploy: it must return the app, not a listing.
4. Keep the base path in one environment variable, empty unless a host needs a subfolder.
