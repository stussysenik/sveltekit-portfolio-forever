# OpenSpec — sveltekit-portfolio-forever

Lightweight change-proposal log for this portfolio. Each non-trivial change gets a
folder under `openspec/changes/NNN-slug/` with at least a `proposal.md`; larger ones
add `design.md` (wireframes / decisions) and `tasks.md` (checklist). When a change
ships, move its folder to `openspec/archive/`.

Conventions mirror ~/dev/mymind-clone-web/openspec (numbered changes, status header).

## Index

- `changes/001-works-interaction-prototypes/` — explore how a /works grid card opens
  its artist statement (morph master/detail + alternative prototypes). **Proposed.**
- `changes/002-lit-design-system-superrepo/` — centralize the design system into a
  framework-free core (tokens + xstate machines + CVA maps + utils) + a Lit Web Component
  primitives layer, in a new `forever/` Turborepo; SvelteKit stays flagship (native views,
  native SSR). Gated on a `ThemeSwitcher` proof slice. **Accepted — Phase 1 proof PASSED**
  (2026-06-25); superrepo built at `/data/forever`, Phase 2 (absorb this app) unblocked.
- `changes/003-lit-migration-live-repo/` — incrementally migrate Svelte core UI components
  (`ThemeSwitcher`, `FontSwitcher`) into Lit Web Components within the live repo. **Completed.**
