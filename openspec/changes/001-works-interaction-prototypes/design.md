# Design — 001-works-interaction-prototypes

ASCII wireframes for each prototype. The grid (State 0) is identical everywhere.

## State 0 — Grid (canonical /works, and the entry for every prototype)

```
WORKS                                          12 projects
┌──────────────┬──────────────┐
│ ▣ live BYOA  │ ▣ live FYOA  │   ▣ = live iframe thumbnail (embeddable)
├──────────────┼──────────────┤       or poster (gated → launch)
│ ▣ typewriter │ ▣ iPod       │
├──────────────┼──────────────┤
│ ▣ …          │ ▣ …          │
└──────────────┴──────────────┘
```

## A — detail-route (href)

```
GRID  /works/lab/detail-route      click     /works/lab/detail-route/byoa
┌──────┬──────┐                              ┌────────────────────────────┐
│ ▣    │ ▣    │                              │ ‹ back to works             │
│ BYOA │ FYOA │      ───────▶                │ ┌──────────┐ BYOA           │
├──────┼──────┤                              │ │ live site│ statement…     │
│ ▣    │ ▣    │                              │ │          │ research…      │
│ typw │ iPod │                              │ └──────────┘ materials· url↗ │
└──────┴──────┘                              └────────────────────────────┘
                                             shareable URL · real back button
```

## B — lightbox (embedded overlay)

```
GRID stays behind (dimmed)             overlay opens centered
┌──────┬──────┐                        ┌────────────────────────────┐
│ ▣    │ ▣    │                        │ ✕                    BYOA   │
│      │      │       ──────▶          │ ┌──────────┐ statement…     │
├──────┼──────┤                        │ │ live site│ research…      │
│ ▣    │ ▣    │                        │ └──────────┘ materials· url↗ │
└──────┴──────┘                        └────────────────────────────┘
grid never reflows · Esc / click-out closes
```

## C — inline-expand (accordion)

```
GRID — card expands in place, no navigation
┌────────┬────────┐
│▣ BYOA ▾│▣ FYOA  │
╞════════╧════════╡  ◀ BYOA opens beneath its row (rows below shift down)
│ ▣ live   STATEMENT          │
│ site     research· materials│
│          url ↗              │
╞════════╤════════╡
│▣ typw  │▣ iPod  │
└────────┴────────┘
stays on grid · one open at a time
```

## D — morph-bottom (LEAD) — grid card morphs to full-viewport master/detail

```
State 1 (grid)            State 2 (morphed, full viewport)
┌──────┬──────┐           ┌────────────────────────────────────────────┐
│ ▣    │ ▣    │           │ WORKS ▸ BYOA                            ✕   │
│ BYOA │ FYOA │  click +  ├──────────────────────────┬─────────────────┤
├──────┼──────┤  morph →  │                          │ STATEMENT       │
│ ▣    │ ▣    │           │     live interactive     │ research        │
│ typw │ iPod │           │     site (expanded card) │ materials       │
└──────┴──────┘           │                          │ url ↗           │
                          ├──────────────────────────┴─────────────────┤
                          │ ◂ BYOA · FYOA · typw · iPod · DVD · … ▸     │ master rail
                          └────────────────────────────────────────────┘
clicked card = shared element scaling into the live-site pane · STEP_EASE
✕ / Esc morphs back down to the grid
```

## E — morph-left — same morph, vertical master rail

```
┌───┬──────────────────────────┬─────────────────┐
│BYO│                          │ STATEMENT       │
│FYO│     live interactive     │ research        │
│typ│     site                 │ materials       │
│iPo│                          │ url ↗           │
│ … │                          │             ✕   │
└───┴──────────────────────────┴─────────────────┘
master rail (left) · detail = site | statement
```

## Shared detail panes (used by A/B/C/D/E)

- **Left**: live interactive site (iframe) for `embed:'iframe'`; for `embed:'launch'`
  (gated) a clean launch panel — "Runs behind authentication" + accent Launch button —
  never the auth screen.
- **Right**: title · category · `url ↗` (the calm way out) · STATEMENT · RESEARCH ·
  MATERIALS (chips) · optional MEDIA gallery.

## Motion

- Morph in/out and pane swap use `STEP_EASE` from `motion.ts`.
- `prefers-reduced-motion` and `?fx=0` disable it (handled by `motionEnabled()`).
