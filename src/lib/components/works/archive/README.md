# works/archive — ARCHIVED, not rendered

Alternate /works concepts kept for later revival (per owner's request: archive,
don't delete). Nothing imports these from live routes.

- `MorphView.svelte` + `WorkDetailPanes.svelte` — the master/detail "spread":
  one work per page (live app + statement · research · materials · impact),
  ←/→ flips works, URL-per-work. Revive by restoring a `/works/[[slug]]` route
  and re-mounting MorphView; `works.ts` still carries all authored fields.
- `WorksGrid.svelte` — the "living wall" tile grid (scaled 1280px desktop
  embeds, sequential gate-loading, convex work-color glow).
- `IndexTable.svelte` / `IndexLive.svelte` — prototype index variants
  (pure tachyons table / table + fixed live pane).
- `PrototypeSwitcher.svelte` — the dev-only ?v= variant switcher.

Decision record: openspec/changes/004-works-rebus-index/ (and archived 001).
