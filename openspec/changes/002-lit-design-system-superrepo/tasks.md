# Tasks: 002-lit-design-system-superrepo

Spec-first. Do **not** start Phase 1 until the proposal is accepted. Do **not** start
Phase 2 (absorb the real app) until the Phase 1 proof slice passes its bar (see
`proposal.md` → "The proof slice").

## Phase 0 — Spec (this change)

- [x] Write `proposal.md`, `design.md`, `tasks.md`
- [x] Update `openspec/project.md` index
- [x] User accepts the proposal ("execute this and finish the spec", 2026-06-25)

## Phase 1 — Superrepo + proof slice (gated on acceptance) — ✅ PASSED

Built in a **new `forever/` folder**, not this repo. Lives at `/data/forever` (sibling to
`sveltekit-portfolio-forever`, same disk — open question resolved, see `design.md`).

- [x] Decide `forever/` location on disk → `/data/forever`
- [x] Turborepo scaffold (bun workspaces): `packages/`, `apps/` + `turbo.json`
- [x] `packages/tokens` — lifted `src/app.css :root` → `tokens.css` (`--space-*`, `--color-*`,
      `--font-size-*`, responsive `:root` overrides, `[data-theme]` + `[data-font]` variants)
- [x] `packages/core` — lifted `theme.ts` from `src/lib/machines` (xstate core, no Svelte binding)
- [x] `packages/ui-lit` — `MachineController` reactive controller drives an xstate actor
      (auto start/stop, `requestUpdate` per snapshot — replaces the `@xstate/svelte` binding)
- [x] `packages/ui-lit` — built `<x-theme-switcher>`:
  - [x] reads `--color-*` tokens through the shadow boundary
        (verified: shadow `.theme-toggle` computes `oklch(0.68 0 0)` from `--color-text-subtle`)
  - [x] drives `theme.ts` via the controller (no `@xstate/svelte`)
  - [x] toggles `data-theme` on `:root`, propagates across the boundary
        (verified: click flips `:root[data-theme]`; shadow icon + token colors repaint)
  - [x] semantic-class styling from tokens in `static styles` (no UnoCSS inside the component)
        — CVA not yet needed for a single primitive; introduced in Phase 2 with the Button family
- [x] `apps/sveltekit-probe` — real SvelteKit (`@sveltejs/kit` 2.57, svelte 5.55, vite 8,
      `adapter-node`), imports tokens + `<x-theme-switcher>` (hand-authored kit config rather
      than the interactive `bun create svelte` wizard — same real `@sveltejs/kit` + SSR)
  - [x] thin Svelte wrapper `lib/ui/ThemeSwitcher.svelte` over `<x-theme-switcher>`
  - [x] verified under real SSR (`vite build` → `node build`): SSR HTML carries the light-DOM
        content + an empty `<x-theme-switcher>` that client-upgrades; inline `<head>` theme
        script prevents palette FOUC. No unacceptable FOUC.
- [x] **Gate review**: all four proof-slice criteria PASS → proceed to Phase 2. See result below.

### Phase 1 result (2026-06-25)

All four pass/fail criteria met (verified in a real browser against the `adapter-node` build):

1. ✅ **Tokens cross the shadow boundary.** The shadow-root button resolves its color from
   `--color-text-subtle` (`oklch(0.68 0 0)` light, `#8A8A90` in terminal) — confirmed via
   `getComputedStyle` inside the shadow root.
2. ✅ **Reactive controller, not `@xstate/svelte`.** `MachineController` owns the actor;
   clicking sends `SET_THEME`, the snapshot subscription calls `requestUpdate`, Lit
   re-renders (icon fills, `.dark` class flips). The binding is *clean* — in fact cleaner
   than the source `ThemeSwitcher.svelte`, which needed a manual `$state` mirror because the
   `@xstate/svelte` snapshot didn't stay reactive.
3. ✅ **`data-theme` propagates.** Toggle flips `:root[data-theme]` (machine `applyTheme`
   action); the change crosses back into the shadow root and repaints token-driven styles;
   `localStorage` persists. Confirmed both directions (minimal ⇄ terminal).
4. ✅ **Real SSR, acceptable FOUC.** `adapter-node` production build serves real
   server-rendered HTML with all page content present; only the switcher chrome upgrades
   client-side; the synchronous `<head>` theme script applies the stored palette pre-paint.

→ The seam is de-risked. Phase 2 (absorb the real app + port primitives) is unblocked.

## Phase 2 — Absorb + port (gated on Phase 1) — ◐ CORE SLICE DONE (2026-06-26)

Built in the `/data/forever` superrepo (copy-in; the live deployed repo is untouched —
"no production cutover" non-goal honoured). The live repo keeps shipping as-is.

- [x] Move this repo in as `apps/sveltekit` (copy-in via rsync, excl node_modules/.git/
      .svelte-kit/build/openspec; preserves Vercel adapter, Sanity, mdsvex). Renamed pkg
      `@forever/sveltekit`; added `@forever/{core,tokens,ui-lit}` workspace deps.
- [x] Lift `src/lib/styles/variants.ts` → `packages/core` (`easing`, `badge`, `card`,
      `techLabel`, `link`). App's `$lib/styles/variants.ts` is now a thin re-export.
- [x] Lift `src/lib/utils/*` → `packages/core` — **only the framework-free ones**
      (`time.ts`, `overlap-detector.ts`). **Deviation from spec:** `motion.ts` was NOT
      lifted — it imports `$app/environment` + `$lib/data/layout-config` + `gsap` and is
      flagged experimental/temporary, so it stays native per "GSAP set-pieces stay native".
- [x] Lift remaining machines (`font`, `command-palette`, `highlight`) → `packages/core`.
      App's `$lib/machines/*` are now thin re-exports (single source of truth, zero call-site churn).
- [x] Port portable primitives to `ui-lit`: `Button`, `Badge`, `Card`, `Tag`, `Divider`
      (decorator-free Lit; semantic classes in `static styles` driven by tokens; container
      queries; attribute+slot API). **Layout atoms not yet ported.**
- [x] Port re-authored chrome to `ui-lit`: `CommandPalette`, `FontSwitcher`,
      `TableOfContents` (2026-06-26). All decorator-free, token-driven, mobile-first.
  - [x] `<x-font-switcher>` — drives `fontMachine` via `MachineController` (no `@xstate/svelte`);
        reactive snapshot is the source of truth. 3 faces, matches source exactly.
  - [x] `<x-command-palette>` — `$state/$effect/$derived` → Lit reactive state + lifecycle.
        Page list is app data, passed via `.items` (kept generic). Navigation decoupled:
        fires a cancelable `x-navigate` event (wrapper calls `goto`; raw hosts fall back to
        `location.assign`). Window `keydown` + `open-command-palette` listeners.
  - [x] `<x-table-of-contents>` — IntersectionObserver scroll-spy across the shadow boundary
        (observes the page's light-DOM section ids); GSAP `snapIndicator` reimplemented with
        WAAPI `element.animate(steps(6))` + `prefers-reduced-motion` (no GSAP in the DS, per D4).
        Heavy UnoCSS responsive utilities → mobile-first media-query CSS; `bg-surface/92` →
        `color-mix`. **Layout atoms: N/A** — no existing atoms to port (layout is UnoCSS
        utilities in markup); net-new atoms deferred until a real consumer needs them.
- [x] Thin Svelte wrappers in `apps/sveltekit/src/lib/ui/*` for each primitive (Button/
      Badge/Card/Tag/Divider + barrel `index.ts`). App stays idiomatic Svelte.
- [◐] Demote UnoCSS to **app-shell layout only** — tokens fully centralized (app.css `:root`
      block + theme/font variants replaced by `@import '@forever/tokens/tokens.css'`,
      1101→816 lines, values byte-identical). UnoCSS still drives app-shell utilities +
      the dynamic `!important` theme-override shim; full demotion deferred.
- [x] Leave native + un-centralized: PortableText renderers, `Ascii*`, `WaveformPlayer`,
      GSAP set-pieces, `RequestCv`, `motion.ts` — all untouched.
- [x] Confirm no regression — **build + typecheck + runtime visual verified** (2026-06-26):
      see "Phase 2 result" below. Live deployed repo untouched (only this `tasks.md` changed).

### Phase 2 result (2026-06-26)

What's proven:
1. ✅ **Packages build clean.** `@forever/core` and `@forever/ui-lit` both `tsc` exit 0
   (8 + 8 modules incl. declarations).
2. ✅ **Centralization seam type-checks with zero new errors.** `svelte-check` on the
   absorbed app: 3 errors / 13 warnings, and **all 3 errors are pre-existing app issues**
   (`@portabletext/types` hoist resolution ×2 + an implicit-`any` in `sanity/math.server.ts`),
   none from `@forever/*`, the machine/variant/util re-exports, or the wrappers.
3. ✅ **Full production build (incl. SSR server bundle) compiles** consuming all three
   `@forever/*` packages — token `@import`, machine/variant/util re-exports, and the Lit
   wrappers all resolve. `vite build` → `✓ built in ~15s`; `.svelte-kit/output/server` +
   `client` artifacts produced.
4. ⚠️ **One env blocker, not a DS issue:** `adapter-vercel` aborts post-compile with
   "Unsupported Node.js version: v23.8.0" (it accepts 20/22/24). Build with Node 22/24, or
   pin a runtime in the adapter config, to produce a deployable Vercel bundle.

The expensive, re-authored-every-rebuild layer (tokens + machines + variants + utils + chrome)
is now centralized and consumed.

### Phase 2 result — chrome ports + runtime visual (2026-06-26, addendum)

5. ✅ **All three chrome elements build clean** (`tsc` exit 0) and the absorbed app still
   type-checks with **zero new errors/warnings from the ports** — same 3 pre-existing
   Sanity/`@portabletext` errors, none from the new chrome or wrappers.
6. ✅ **Runtime visual verified in a real browser** (vite dev, throwaway `_ds-probe` route,
   since removed). Command palette opens (Cmd+K / `open-command-palette`), renders all 17
   items + refs + backdrop blur; font switcher matches the native one; ToC scroll-spy
   highlights the active section.
7. ✅ **Mobile-first, verified across widths.** ToC: floating pill <1200px, fixed right rail
   ≥1200px (reveals on scroll). Command palette: refs hidden <640px, shown ≥640px. Base
   styles are mobile; min-width breakpoints scale up (same posture as `tokens.css`).
8. 🐞→✅ **Found & fixed a real CSS bug** surfaced only at runtime: `container-type: inline-size`
   on shrink-to-fit inline hosts (`<x-button>`, `<x-font-switcher>`, `<x-theme-switcher>`)
   applies inline-size containment → the host computes its own width as if empty → **collapses
   to 0** (button host was 0px wide while its inner button was 75px). Removed `container-type`
   from those hosts (buttons size to content; responsive padding is now a mobile-first media
   query). **Kept it only on `<x-card>`** — block-level → definite inline size from its column,
   so the container query is correct there (the one legit use). CSS audit otherwise clean:
   no scattered `clamp()` (fluid type lives once in tokens), `vh` only for the ToC panel cap,
   `color-mix` for translucency.

⚠️ Env blocker unchanged: `adapter-vercel` rejects Node v23.8.0 (use 20/22/24). And the
absorbed copy has no `.env`, so Sanity-driven pages render empty locally — content is intact
in Sanity + the live deployment, not lost. Chrome is incorporated **alongside** native (Lit
wrappers available in `$lib/ui`; the flagship keeps its native chrome — no rip-replace).

Still open (Phase 3): wire a second consumer (eleventy/astro) to consume `tokens` + `ui-lit`
raw, proving zero-re-authoring portability.

## Phase 3 — Second consumer (validates the whole thesis)

- [ ] Wire `apps/eleventy` (or `astro`) to consume `tokens` + `ui-lit` raw (`<x-*>`, no wrapper)
- [ ] Confirm a primitive renders identically with zero re-authoring → portability proven

## On ship

- [ ] Move `openspec/changes/002-lit-design-system-superrepo/` → `openspec/archive/`
