# Quizykoo — handoff context

This is the source for **https://digital.quizykoo.com** — a pay-per-test quiz app for Indian kids aged 7–11 (Vikas Gupta's project). Next.js 14, static export (`output: 'export'` in `next.config.js`), deployed to GitHub Pages via `.github/workflows/deploy.yml`. Custom domain is set via `public/CNAME` (`digital.quizykoo.com`), served at the domain root (no base path).

## What just changed (this handoff — v3, "designed afresh")

The owner asked to discard the previous homepage redesign entirely and start over with a bolder, more editorial visual concept. That concept was first designed and approved as a standalone Claude "Design" canvas (multi-artboard mockup), then translated into real code here. **`src/components/HomeScreen.tsx` was fully rewritten** — every section below is new or restyled, but all real app behavior (topic picking, age-mode toggling, pricing CTAs) is unchanged and still wired to the same handlers/components as before:

- **Hero** — bigger, bolder headline ("Play Smart. Learn Fast.") in four accent colors, a rotated pill badge ("AGES 7–11 · INDIA'S FAVOURITE QUIZ APP"), soft oversized color-blob decorations behind the content, and the existing `Koo` mascot (state `cheering`) with three scattered/rotated stat badges ("10 topics", "170+ questions", "₹15 / test") instead of a plain stacked layout. `AgeChips` and the two CTA buttons are reused unchanged.
- **"Who it's for"** — now a full-bleed navy (`#15235E`) editorial section with three alternating numbered rows (01 kid / 02 parent / 03 teacher), each persona image sitting directly on the dark background (drop-shadow only, no card), alternating left/right on desktop.
- **"How it works"** — three numbered circular steps connected by a dashed horizontal line on desktop (hidden on mobile), replacing the previous flat grid.
- **Topics** — section header restyled (eyebrow label + heading + live question-bank count), but **`TopicGrid` itself is untouched and still fully functional** (real counts, `onPick` wiring, selection state).
- **FAQ** — section header restyled to match the new eyebrow/heading pattern; **`FaqGrid` component itself is untouched**.
- **Pricing** — cards restyled (cream vs. raised navy "Popular" card with a rotated badge), but still call the same `onGo('packs')` handler as before — no pricing logic changed.
- **New closing CTA band** — a final full-width navy section with the `Koo` mascot (state `idle`) and a last "Try free quiz" button, which didn't exist in the previous version.

No new image assets were added in this pass — the new design reuses existing files already in `public/images/` (`koo-cheering.jpg`, `koo-idle.jpg`, `persona-kid.jpg`, `persona-parent.jpg`, `persona-teacher.jpg`, `koo-explorer.jpg`, `koo-champion.jpg`).

`src/components/AgeChips.tsx` is unchanged from the previous handoff (already uses the `koo-explorer.jpg` / `koo-champion.jpg` mascot images).

## Rejected directions (context, don't redo)

1. An early attempt used a single wide "hero scene" image compositing Koo + a parent/child + a teacher into one picture. Rejected as a collage of glued-together vignettes in a softer, more generic art style. Don't regenerate it.
2. The *previous* homepage version (v2 — Koo + stat chips in a plain hero, boxed "Who it's for" cards, flat "how it works" grid) was explicitly discarded by the owner in favor of this v3 "afresh" redesign. Don't revert to it.

## Known gaps / things to verify

- **Build has not been run or verified.** The environment this was developed in had network access disabled, so `npm ci` / `npm run build` could not be executed. Please run a full build (`npm install && npm run build`) before deploying, and fix any TypeScript/lint issues that turn up — in particular, double-check the inline-style objects in the new `HomeScreen.tsx` sections (hero decorative blobs, "who it's for" alternating rows, pricing cards) compile cleanly under strict TS.
- `CheckoutScreen.tsx` is an explicitly-labeled simulated payment ("Prototype: tap Pay to simulate payment") — no real UPI gateway is wired up. Not part of this handoff's scope, just noted for awareness.
- The "170+ questions" stat badge in the hero is an approximate round number based on `src/data/all_questions.json`'s actual per-topic counts at the time of writing (sum ≈170). Recompute if the question bank changes.
- No automated tests exist in this repo.

## Deploy

Push to `main` (or `workflow_dispatch`) triggers `.github/workflows/deploy.yml`, which builds with `next build` (static export to `out/`) and deploys via `actions/deploy-pages`. No manual deploy steps needed beyond a normal `git push`.
