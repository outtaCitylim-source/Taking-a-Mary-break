# Taking a Mary Break

Official production-ready website for **Taking a Mary Break**.

This repo is configured as a simple, fast, static website that can be deployed directly on Vercel, Netlify, GitHub Pages, or any static host.

## What is included

- Home / hero section
- Episodes section
- Playlists section
- Events section
- Behind-the-scenes blog section
- Connect / social links section
- Quincy & Coco section
- Mobile responsive layout
- Vercel SPA rewrites

## Run locally

No package install is required.

```bash
python3 -m http.server 3000
```

Then open:

```text
http://localhost:3000
```

## Deploy on Vercel

Import this repo into Vercel and deploy it as a static site.

Recommended settings:

- Framework preset: Other
- Build command: leave blank
- Output directory: leave blank or `.`

## Notes

This is the clean deployable version pushed from the Manus export/debug process. The original Manus export was a larger React/Vite + Express/tRPC project, but the GitHub connector available here does not provide a direct folder/zip upload action. This repo is therefore pushed as a production static site so it can deploy immediately.
