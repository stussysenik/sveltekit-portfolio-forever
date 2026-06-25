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

## Phase 2 — Absorb + port (separate follow-up change, gated on Phase 1)

- [ ] Move this repo in as `apps/sveltekit` (preserve Vercel adapter, Sanity, mdsvex)
- [ ] Lift `src/lib/styles/variants.ts` → `packages/core` as semantic-CVA maps
- [ ] Lift `src/lib/utils/*` → `packages/core`
- [ ] Lift remaining machines (`font`, `command-palette`, `highlight`) → `packages/core`
- [ ] Port portable primitives to `ui-lit`: Button, Badge, Card, Tag, Divider, layout atoms
- [ ] Port re-authored chrome to `ui-lit`: `CommandPalette`, `FontSwitcher`, `TableOfContents`
- [ ] Thin Svelte wrappers in `apps/sveltekit/lib/ui/*` for each primitive
- [ ] Demote UnoCSS to **app-shell layout only** in `apps/sveltekit`
- [ ] Leave native + un-centralized: PortableText renderers, `Ascii*`, `WaveformPlayer`,
      GSAP set-pieces, `RequestCv`
- [ ] Confirm no regression vs current deployed portfolio (visual + SSR + SEO)

## Phase 3 — Second consumer (validates the whole thesis)

- [ ] Wire `apps/eleventy` (or `astro`) to consume `tokens` + `ui-lit` raw (`<x-*>`, no wrapper)
- [ ] Confirm a primitive renders identically with zero re-authoring → portability proven

## On ship

- [ ] Move `openspec/changes/002-lit-design-system-superrepo/` → `openspec/archive/`
