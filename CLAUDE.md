# Quizykoo — handoff context

This is the source for **https://digital.quizykoo.com** — a pay-per-test quiz app for Indian kids aged 7–11 (Vikas Gupta's project). Next.js 14, static export (`output: 'export'` in `next.config.js`), deployed to GitHub Pages via `.github/workflows/deploy.yml`. Custom domain is set via `public/CNAME` (`digital.quizykoo.com`), served at the domain root (no base path).

## What just changed (this handoff)

The homepage hero and a new "Who it's for" section were redesigned for more vibrancy and to speak to three audiences — kids, parents, teachers — in one glance. Changes are already applied in this checkout:

- **`src/components/HomeScreen.tsx`**
  - Hero right-hand visual: now a large `Koo` mascot (state `cheering`) plus three small stat chips ("10 topics", "170+ questions", "₹15 per test"), replacing the old static mock quiz-card UI.
  - Hero row is responsive: stacks vertically on mobile (`flexDirection: column` below 1024px), side-by-side on desktop.
  - New **`#who-its-for`** section right after the hero: three persona illustrations (kid / parent / teacher) with a colored tag, title, and one-liner each — no bordered card wrapper, images sit directly on the section background with a soft drop-shadow so they feel native to the page rather than "stock photos in a box."

- **`src/components/AgeChips.tsx`**
  - The Explorer/Champion age-mode toggle now uses two new mascot images (`koo-explorer.jpg`, `koo-champion.jpg`) instead of generic wink/star-struck crops, tying the age toggle into the same character art.

- **New images added to `public/images/`** (all AI-generated via a prompt set, in the same flat-shaded "sticker" style as the existing Koo mascot art, cream `#FBF7EC`-matching backgrounds):
  - `persona-kid.jpg`, `persona-parent.jpg`, `persona-teacher.jpg` — used in the "Who it's for" row.
  - `koo-explorer.jpg`, `koo-champion.jpg` — used in `AgeChips.tsx`.

## Rejected direction (context, don't redo)

An earlier attempt used a single wide "hero scene" image showing Koo + a parent/child + a teacher all composited into one picture. The owner rejected it — it read as a collage of three separately-generated vignettes glued together rather than one believable scene, and the art style was softer/more generic than the existing Koo mascot. Don't regenerate that composite; the per-persona single-character images (already in place) work better and are what's currently wired up.

## Known gaps / things to verify

- **Build has not been run or verified.** The environment this was developed in had network access disabled, so `npm ci` / `npm run build` could not be executed. Please run a full build (`npm install && npm run build`) before deploying, and fix any TypeScript/lint issues that turn up.
- `CheckoutScreen.tsx` is an explicitly-labeled simulated payment ("Prototype: tap Pay to simulate payment") — no real UPI gateway is wired up. Not part of this handoff's scope, just noted for awareness.
- The "170+ questions" stat chip in the hero is an approximate round number based on `src/data/all_questions.json`'s actual per-topic counts at the time of writing (sum ≈170). Recompute if the question bank changes.
- No automated tests exist in this repo.

## Deploy

Push to `main` (or `workflow_dispatch`) triggers `.github/workflows/deploy.yml`, which builds with `next build` (static export to `out/`) and deploys via `actions/deploy-pages`. No manual deploy steps needed beyond a normal `git push`.
