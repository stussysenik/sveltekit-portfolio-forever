# OpenSpec Proposal: 001-works-interaction-prototypes

**Status**: Proposed
**Date**: 2026-06-07
**Branch**: deploy/vercel-cutover

## Summary

The `/works` grid stays as the canonical home. We add an **artist's statement layer**
for all 12 works (statements/research/materials already authored in
`src/lib/data/works.ts`) and explore how a visitor moves from a grid card to that
statement through **several interaction prototypes**, built side-by-side so we can
compare and choose.

Lead candidate (user's mental model, "more aligned"): a **shared-element morph** — click
a grid card and it expands/morphs to fill the viewport as a **constrained master/detail**
(live interactive site + artist statement), with a **master rail** to switch works
laterally; `✕`/Esc morphs back to the grid. Motion reuses the site's existing GSAP
stepped easing (`STEP_EASE = 'steps(6)'` in `src/lib/utils/motion.ts`).

All other patterns are kept as **clearly-labeled, archived-by-default experiments** —
the user wants to look at them as prototypes, expects most will go unused, and requires
they be cleanly organized and denoted (anything unorganized = junk).

## Constraints (from the user)

1. **The existing grid is preserved** — canonical `/works` is untouched.
2. **All three base options + the morph** are built as prototypes to look at; likely
   the winner is #1 or #2, but experimentation is part of the process.
3. Prototypes are **archived/unused code that must be cleanly labeled and organized**,
   denoted as experimental, easy to find and easy to delete.
4. **Never show an auth screen.** Gated apps (FYOA/perplexica, X-Frame-Options: DENY)
   show a clean launch panel, never their login. BYOA uses its `/guest` read-only demo.
5. **Idempotent iterations** — additional design ideas may be added as new slugs without
   disturbing existing ones.
6. **Cost-aware** — spec first; the build is the expensive part.

## Goals

- One authored statement layer (`works.ts`) shared by every prototype — write once.
- A discoverable, isolated lab at `/works/lab` that never touches canonical routing/nav.
- Prototypes that are honest about being live (real iframes / real launch), so the
  comparison reflects reality.

## Non-goals

- No production cutover in this change. Picking a winner and promoting it is a follow-up.
- No Google-Drive media pipeline yet (statements + live embeds first; media gallery is
  already supported by the `works.ts` schema and can be filled later).
- No repo renames / Redwood recovery (parked, separate track).

## Prototype variants

All live under `/works/lab/*`, share `works.ts`, and reuse the grid. Each is one slug:

| Slug | Bucket | Interaction |
|------|--------|-------------|
| `detail-route` | href | Grid card → navigates to `/works/lab/detail-route/<slug>` (own page, shareable URL, back button). Live site + statement. |
| `lightbox` | embedded | Grid card → centered overlay over the dimmed grid; grid never reflows; Esc/click-out closes. |
| `inline-expand` | embedded | Grid card → expands in place (accordion) beneath its row; one open at a time; reflows. |
| `morph-bottom` | embedded · **lead** | Grid card morphs to full-viewport master/detail; master rail along the **bottom**; live site + statement. |
| `morph-left` | embedded · **lead** | Same morph; master rail down the **left** edge. |

`/works/lab` itself is an index page listing the prototypes with a visible
**EXPERIMENTAL — archived design exploration** banner.

## Shared building blocks

- `src/lib/data/works.ts` — single source of truth (done; 12 statements, `embed`,
  `allow`, `materials`, optional `media`).
- `src/lib/components/works-lab/WorksGrid.svelte` — the reusable grid (live-iframe
  thumbnails for embeddable, poster/launch for gated), emitting a `select(work)` event.
  Canonical `/works/+page.svelte` is left as-is; promotion to this shared grid is a
  later step if a winner is chosen.
- `src/lib/components/works-lab/WorkDetailPanes.svelte` — the live-site + statement panes,
  reused by lightbox/inline/morph/detail-route so the detail UI is written once.
- Motion via `motion.ts` `STEP_EASE` (respects `prefers-reduced-motion` and `?fx`).

## Organization & labeling (so it's denoted, not junk)

- All experimental code under `src/lib/components/works-lab/` and routes under
  `src/routes/works/lab/`.
- Every experimental file opens with a banner comment:
  `// EXPERIMENTAL PROTOTYPE — design exploration for change 001. Not used by canonical /works. Safe to delete.`
- `src/lib/components/works-lab/README.md` lists the variants, their status, and how to
  delete the lab in one pass.
- `/works/lab` index renders an on-screen EXPERIMENTAL banner; lab routes are **not**
  linked from the main nav or command palette.

## Risks / notes

- **Local CSP**: BYOA `/guest` only allows `stussysenik.com` (apex + www) as frame
  ancestors, so its live embed shows "refused to connect" on `localhost`. This is by
  design and renders in production. Prototypes should degrade gracefully (poster/skeleton
  behind the frame) rather than show a broken-frame icon.
- **AR filters** need `allow="camera"`; cross-origin camera in a sandboxed iframe may be
  blocked — acceptable, the launch/expand path covers it.
- Keep prototype count bounded to control token cost; more slugs can be added later.

## Rough cost

Shared components (~2) + 5 prototype routes + 1 index + README. Estimate ~150–220k
tokens for a careful, verified build. Spec-first keeps it from ballooning.

## Decision (2026-07-14) — ARCHIVED

**Winner: morph (bottom rail).** Promoted to canonical `/works` as
`src/routes/works/[[slug]]/+page.svelte` + `src/lib/components/works/`
(WorksGrid / WorkDetailPanes / MorphView), with URL-driven selection
(`/works/<slug>` shareable + prerendered via real card links), ←/→ sibling
navigation, and a standardized per-work skeleton (one-liner + stack chips on
cards; statement · research · materials · impact in detail). Lab deleted per
the removal plan in the works-lab README.
