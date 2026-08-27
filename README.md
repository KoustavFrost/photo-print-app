# SheetPress — A4 Photo Sheet Maker

A simple Next.js app for photo studios/print shops: upload a photo, crop it, pick a
standard print size, and instantly get an A4 sheet tiled with as many copies as fit —
downloadable as JPEG or PDF, ready to print and cut.

Everything happens **in the browser**. No photo is ever sent to a server or stored
anywhere — refreshing the page clears it.

## Features

- **Step 1 — Upload**: drag-and-drop or choose a photo from a phone/computer.
- **Step 2 — Crop**: interactive crop with zoom and aspect guides (free, square,
  portrait, passport).
- **Step 3 — Choose size**: dropdown + quick-pick tiles for every standard size:
  2R, 3R, 4R, 5R, 6R, 8R, 12x18, and the Indian Passport/Visa photo (35×45mm).
- **Step 4 — Preview & download**: renders a true-to-scale A4 sheet at 300 DPI with
  the photo tiled edge-to-edge (auto-rotates the layout if it fits more copies),
  optional dashed cut-guide lines, and one-click **JPEG** or **PDF** download.

## Tech stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- [`react-easy-crop`](https://github.com/ValentinH/react-easy-crop) for cropping
- [`jsPDF`](https://github.com/parallax/jsPDF) for PDF export
- Plain `<canvas>` for the A4 sheet rendering/JPEG export — no server, no API routes

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

**Option A — via GitHub**
1. Push this folder to a new GitHub repository.
2. Go to https://vercel.com/new, import the repository.
3. Vercel auto-detects Next.js — leave all settings as default and click **Deploy**.

**Option B — via Vercel CLI**
```bash
npm install -g vercel
vercel
```
Follow the prompts (link/create a project, accept defaults). Then run `vercel --prod`
to deploy to production.

No environment variables or backend services are required — the whole app is static
client-side logic.

## Adjusting or adding sizes

All print sizes live in `lib/sizes.ts` as a simple array of `{ id, label, group,
widthMm, heightMm, note }`. Add, remove, or edit entries there — the dropdown and
quick-pick tiles update automatically.

## Adjusting sheet layout

`lib/canvasUtils.ts` → `generateA4Sheet()` controls:
- `marginMm` — outer page margin (default 5mm)
- `gapMm` — spacing between photos (default 3mm)
- `dpi` — render resolution (default 300, print quality)
- `showCutLines` — dashed cut guides around each photo
- `autoRotateForFit` — tries both orientations and picks whichever fits more copies
