# Tasks — 001-works-interaction-prototypes

## Phase 0 — Foundations (shared, write once)
- [x] `src/lib/data/works.ts` — 12 works with statement/research/materials, `embed`, `allow`.
- [x] `src/lib/components/works-lab/README.md` — lab purpose, variant list, one-pass delete.
- [x] `src/lib/components/works-lab/WorksGrid.svelte` — reusable grid, `onselect(work, rect)`
      + `hrefFor`; live-iframe thumbnails for embeddable, no-auth placeholder for gated.
- [x] `src/lib/components/works-lab/WorkDetailPanes.svelte` — live-site + statement panes
      (skeleton behind blocked frames). Banner comment.
- [x] `src/lib/components/works-lab/MorphView.svelte` — shared morph overlay (bottom|left rail).

## Phase 1 — Lab index
- [x] `src/routes/works/lab/+page.svelte` — EXPERIMENTAL banner + links; noindex; not in nav.

## Phase 2 — Prototypes (one slug each, all reuse Phase 0)
- [x] `lab/morph-bottom` — full-viewport master/detail, bottom rail (LEAD).
- [x] `lab/morph-left` — full-viewport master/detail, left rail.
- [x] `lab/lightbox` — overlay over dimmed grid (`LightboxView.svelte`, Esc/click-out, STEP_EASE pop).
- [x] `lab/inline-expand` — accordion in grid (`InlineExpandView.svelte`, row-aware insert, stepped slide).
- [x] `lab/detail-route` (grid + `lab/detail-route/[slug]` detail page) — href bucket, 404 on bad slug.

## Phase 3 — Motion
- [x] Wire `STEP_EASE` morph-in + close + (reduced-motion fallback via `motionEnabled`).

## Phase 4 — Verify (visual, per CLAUDE.md)
- [x] `npm run check` clean (only pre-existing cv.ts error).
- [x] morph-bottom: iPod loads live & interactive; FYOA shows launch placeholder (no auth);
      BYOA CSP-blocked on localhost (renders in prod); canonical grid untouched.
- [x] All 5 prototypes build + type-check clean (only pre-existing cv.ts error).
- [ ] morph-left visual pass + mobile widths + lightbox/inline-expand/detail-route visual pass.

## Phase 5 — Decide (separate, after review)
- [ ] User picks winner → promote to canonical `/works` → archive this change to
      `openspec/archive/` and delete unused lab variants.

## Notes
- Canonical `src/routes/works/+page.svelte` stays untouched until Phase 5.
- BYOA live embed is CSP-blocked on localhost (renders in prod) — show skeleton, not a
  broken frame.
