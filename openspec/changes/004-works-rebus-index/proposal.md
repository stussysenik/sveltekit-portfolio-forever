# 004 — /works: rebus index one-pager

## Why

/works is being sent to Senior/Staff R&D and ML/AI reviewers, who skim in
seconds. The old grid of nine live iframes was heavy, mobile-hostile, and had
no scannable information architecture. Direction approved by owner
(2026-07-14): tachyons/Cargo editorial register — the index is typography, the
discipline is the aesthetic — and minimum distance to content.

## What changes

1. **One-pager index.** `/works` renders a single typographic table:
   `no. · title · category · materials` in mono uppercase 2xs columns with
   hairline rules. No tiles, no pills, no badges. The whole portfolio is
   visible in one viewport.
2. **Deterministic rails.** The `no.` column sits on the container's left rail
   and `materials` right-aligns to the right rail — the same vertical lines
   the nav establishes (logo left, GitHub icon right). Alignment is the
   aesthetic; nothing floats off-grid.
3. **Rebus hover preview.** Hovering a row floats a live 440×275 frame beside
   the cursor showing the running app. The embed renders at a 1280×800 logical
   desktop viewport scaled uniformly (16:10), so every preview shows the full
   desktop composition — a preview that sells the work, not a collapsed mobile
   layout. Exactly one iframe alive at a time; hidden on touch/no-hover
   devices (`max-md:hidden` + `@media(hover:none)`).
4. **Direct to service.** Rows are plain `<a target="_blank">` to each live
   URL. No intermediary detail page. (Repo gotcha: `hidden md:block` fails
   here — `.hidden` sorts after the media rule in this UnoCSS build; use
   `max-md:hidden`.)
5. **Spread archived, not deleted.** The master/detail "spread" (live app +
   statement · research · materials · impact, ←/→ navigation, URL-per-work)
   plus the grid/table/live-pane variants live in
   `src/lib/components/works/archive/` with a revival README. `works.ts`
   keeps all authored fields.
6. **Content slots are owner-authored.** `oneLiner`/`impact` are optional
   slots in `works.ts`; UI renders visible placeholders when unfilled. Claude
   never invents copy — structure/type/IA only.

## Impact

- `src/routes/works/+page.svelte` — one-pager (replaces `[[slug]]` route)
- `src/lib/components/works/IndexRebus.svelte` — the shipped index
- `src/lib/components/works/archive/` — spread + variants (dormant)
- `src/lib/data/works.ts` — single source of truth; ML-forward ordering
  (FYOA → PH-213 → tools → art/music); FYOA embeds via guest instance
- works-lab deleted per its README; change 001 archived with decision record
