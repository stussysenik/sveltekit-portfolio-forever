# OpenSpec Proposal: 002-lit-design-system-superrepo

**Status**: Accepted · Phase 1 proof slice **PASSED** (2026-06-25)
**Date**: 2026-06-25
**Branch**: master
**Superrepo**: `/data/forever` (built & verified; `bun install && bun run build:packages`,
probe at `apps/sveltekit-probe`). See `tasks.md` → "Phase 1 result" for the gate verdict.

## Summary

Extract this portfolio's design system into a **centralized, framework-free core**
consumed by every "forever" incarnation (this SvelteKit app + the Astro / Eleventy /
Next rebuilds), and add a **Lit Web Component** layer for the genuinely portable visual
primitives. The goal is to stop re-authoring the expensive parts (tokens, state machines,
variant logic, utils) in every framework rebuild, while keeping **SvelteKit as the
flagship that benefits most** — it keeps native Svelte views and native SSR.

The work happens in a **new `forever/` superrepo** (Turborepo over bun workspaces),
**not** in this repo directly. This repo is later absorbed as `apps/sveltekit`. Before
any migration we build **one vertical-slice proof** — the `ThemeSwitcher` — and only
proceed if it passes a pre-agreed bar.

This change is the outcome of a design grilling session (see `design.md` for the full
decision trail and the alternatives that were rejected).

## The core insight

"Centralize everything in Lit" was considered and **rejected**. Uniformity of the *view*
layer is not centralization of the *source of truth*, and forcing the SvelteKit flagship
to render through a Shadow DOM boundary it doesn't need makes the flagship *worse* to make
the periphery exist — the opposite of the stated goal ("SvelteKit should benefit most").

The expensive thing re-authored in every rebuild is **logic + tokens**, not markup. In
this repo that layer is *already* nearly framework-agnostic:

- `src/lib/machines/*` — `xstate` core (only the `@xstate/svelte` binding is Svelte-specific)
- `src/lib/styles/variants.ts` — CVA variant maps (pure `props → class` logic)
- `src/lib/utils/*` — `overlap-detector`, `motion`, `time` (plain TS)
- `src/app.css` `:root` — tokens (tachyons grid, fluid type, OKLCH colors)

So we **centralize the core, keep views local**, and treat Lit as one optional view target.

## Constraints (from the user)

1. **SvelteKit benefits most.** The flagship keeps native Svelte views, native SSR, and
   idiomatic ergonomics. No regression to the deployed portfolio.
2. **Centralized and elegant.** One place to change a token / machine / variant and have
   every incarnation inherit it. Solo-dev ergonomics over enterprise ceremony.
3. **Don't touch the working repo first.** This app is 52 commits deep and deployed on
   Vercel; it is **not** the guinea pig. Prove the seam in a fresh folder, then absorb.
4. **Real proof, not a toy.** The experiment consumes real pieces (real `app.css` tokens,
   real `theme.ts` machine, a real SvelteKit probe app) — toy buttons prove nothing about
   the hard cases (SSR/hydration, tokens across the boundary, machine binding).
5. **Spec-first, cost-aware.** The build is the expensive part; gate it on the proof slice.

## Goals

- A single `packages/core` + `packages/tokens` that every forever-repo imports.
- A `packages/ui-lit` of portable primitives + re-authored-every-time chrome, authored
  once, usable in any framework (or buildless HTML).
- SvelteKit consumes the core in **native Svelte views**; consumes Lit primitives through
  **thin Svelte wrappers** so app code stays idiomatic Svelte and never sees the seam.
- A passing `ThemeSwitcher` vertical slice that de-risks absorbing the real app.

## Non-goals

- **No big-bang migration.** Tokens → one machine → one primitive, incrementally.
- **No "everything in Lit."** SSR-critical, data-bound, app-specific views stay native.
- **No `@lit-labs/ssr` / Declarative-Shadow-DOM glue** in this change. Lit primitives are
  **client-upgraded**; content SSRs via light-DOM slots. Revisit SSR glue only if a forever
  host makes a content component genuinely portable.
- **No production cutover.** This repo keeps shipping as-is until the proof passes and a
  separate follow-up absorbs it as `apps/sveltekit`.

## What goes where

| Layer | Lives in | Examples | SSR |
|-------|----------|----------|-----|
| **Tokens** | `packages/tokens` | `tokens.css` (`--space-*`, `--color-*`, `--font-size-*`, `[data-theme]`), tachyons scale data | n/a (CSS) |
| **Core (framework-free)** | `packages/core` | `xstate` machines, CVA variant maps (semantic classes), `utils/*` | n/a (logic) |
| **Lit primitives + chrome** | `packages/ui-lit` | `Button`, `Badge`, `Card`, `Tag`, `Divider`, `CommandPalette`, `ThemeSwitcher`, `FontSwitcher`, `ToC` | client-upgrade; slots SSR |
| **Native Svelte views** | `apps/sveltekit` | content pages, thin wrappers over `ui-lit`, page composition | full SSR |
| **Stays native, not centralized** | `apps/sveltekit` | Sanity/PortableText renderers, canvas/rAF toys (Ascii*, Waveform), GSAP set-pieces | full SSR |

## Key technical decisions (rationale in `design.md`)

1. **Drop UnoCSS *inside* the design system.** UnoCSS atomic/attributify CSS does not
   cross the Shadow DOM boundary; CVA-emitted utility strings resolve to nothing in a
   shadow root. Inside `ui-lit`, CVA emits **semantic** class names defined in
   `static styles = css\`…\`` and driven by **CSS custom-property tokens**. UnoCSS/tachyons
   stays for **app-shell layout in light DOM** only.
2. **Tokens are the cross-framework contract.** Custom properties inherit across shadow
   boundaries; they are the one thing every host (with or without UnoCSS) can supply.
3. **Container queries replace viewport breakpoints** inside primitives
   (`:host { container-type: inline-size }` + `@container`) — components respond to their
   own width, not the screen, which is what makes them portable into any layout.
4. **Lit reactive controllers** wrap `ResizeObserver` / `requestAnimationFrame` / the
   `xstate` actor — automatic connect/disconnect cleanup, replacing the `@xstate/svelte`
   binding and ad-hoc listeners.
5. **Attribute + slot API.** Strings/enums/booleans as attributes; content via `<slot>`.
   Slotted children are light DOM → they **SSR into the initial HTML** (SEO-safe) and keep
   host styling. Only the component chrome upgrades client-side. Avoid complex object props.
6. **Thin Svelte wrappers** in `apps/sveltekit` restore native props/events/snippets over
   each Lit primitive, so the flagship's ergonomics are idiomatic Svelte.

## The proof slice (pass/fail gate)

Build `ThemeSwitcher` end-to-end and proceed **only if all pass**:

- [ ] `<x-theme-switcher>` reads `--color-*` tokens **through the shadow boundary**.
- [ ] It drives the real `theme.ts` `xstate` machine via a **reactive controller** (no
      `@xstate/svelte`), and the binding is clean, not ugly.
- [ ] `data-theme` toggling on `:root` propagates correctly across the boundary.
- [ ] It renders **acceptably (or degrades gracefully) under real SvelteKit SSR** in a
      probe app — no unacceptable FOUC.

If it FOUCs unacceptably or the controller binding is ugly, we learned that for the cost
of one folder — not a migration.

## Risks / notes

- **Toy-app trap.** A greenfield slice that "works" against hello-world proves nothing.
  The probe app must be a real `bun create svelte` hitting real SSR/hydration. (Constraint 4.)
- **SSR of shadow content.** Without Declarative Shadow DOM, a custom element's shadow
  content is client-only. Mitigation: keep SSR-critical content in **light-DOM slots** and
  in native Svelte views; chrome can client-upgrade.
- **Object props across the boundary.** Attributes are strings; pass data via flat
  attributes + slots, marshal anything complex in the Svelte wrapper.
- **Turbo ≠ centralization.** Turbo is task orchestration + cache; **bun workspaces** do
  the linking. Use `create-turbo` mainly as the `packages/` + `apps/` generator.
- **Forms in shadow DOM** (`RequestCv`) need form-associated custom elements
  (`ElementInternals`) — out of scope here; such components stay native Svelte for now.
- **Re-coupling risk.** Adding per-framework SSR glue later partly eats the "DS outlives
  framework churn" benefit; deferred deliberately (non-goal).

## Rough cost

Superrepo scaffold + `packages/tokens` + `packages/core` (lift machines/variants/utils) +
`packages/ui-lit` with the `ThemeSwitcher` slice + one SvelteKit probe app. Estimate
~120–180k tokens to a verified proof. Absorbing the full app and porting the remaining
primitives is a **separate, later change**, gated on this proof.
