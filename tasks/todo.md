# /works pop-up detail system

Goal: every `/works` tile can open a focused detail pop-up holding an artist's
**statement · research · materials · media (photos/videos)**, plus a way to actually
*use* the app (live embed or external launch). Build the mechanism for all works;
fill **BYOA** and **FYOA** first.

## Plan

- [ ] 1. Content model — `src/lib/data/works.ts`: typed `Work` interface
      (slug, title, url, category, poster, embed: 'iframe'|'launch', statement,
      research, materials[], media[]) + migrate the 12 works out of the component.
- [ ] 2. Draft BYOA + FYOA statement/research/materials (user edits later).
- [ ] 3. `src/lib/components/WorkDetailModal.svelte` — overlay (matches
      CommandPalette pattern): hero/media gallery on the left, statement/research/
      materials column on the right, live `/guest` iframe for BYOA (interactive),
      "Launch ↗" for FYOA. Esc / click-out / ✕ to close, focus trap, scroll lock.
- [ ] 4. Rewire `src/routes/works/+page.svelte` to consume the data; tile click →
      modal when the work has detail, else external (current behavior preserved).
- [ ] 5. Media: pull photos/videos from Google Drive → `static/works/<slug>/`,
      serve locally. (Needs user Drive auth + folder.)
- [ ] 6. Verify visually (dev server + DevTools) at desktop + mobile widths;
      confirm BYOA live demo is interactive inside the modal and FYOA launches.

## Review
(to fill after implementation)

---

# /likes ← Are.na "friendly reminder" — disciplined box system

## Plan
- [x] `src/lib/arena/types.ts` — normalized `LikeBlock` / `LikeChannel` / `LikesData`
- [x] `src/lib/arena/client.ts` — v3 Bearer fetch + pagination + normalize, server-only token
- [x] `src/routes/likes/+page.server.ts` — `prerender=false`, ISR 60s, `load()`
- [x] `src/routes/likes/feed/+server.ts` — token-safe JSON endpoint for client polling (ISR 30s)
- [x] `src/lib/components/likes/LikeBox.svelte` — uniform box chrome + per-type renderers
- [x] `src/lib/components/likes/LikesGrid.svelte` — fixed-column modular grid (2/3/4)
- [x] `src/routes/likes/+page.svelte` — header stamp + live poll (focus + 30s), essentialist motion
- [x] Verify with chrome-devtools (renders, live stamp, no token leak, responsive)

## Notes
- Token is **v3** (`ARENA_PERSONAL_ACCESS_TOKEN`), works only on `api.are.na/v3`, server-only.
- Are.na has no realtime push → ISR + client poll = "as live as the API allows".

## Review
Done & verified in-browser (desktop 1280 + mobile 390):
- Renders the live channel — title "friendly reminder💙", description, "● 3 things · updated 9h ago · are.na ↗" stamp, 3 VIDEO boxes (thumb + ▶ + youtube.com ↗).
- **Zero console errors/warnings.** Token **not** present in served HTML.
- `GET /likes/feed → 200` fired automatically after 30s with no user action → client auto-fetch proven; it hits same-origin, never Are.na, so the token stays server-side.
- Disciplined uniform box grid: 2 cols (mobile) / 3 (sm) / 4 (lg). Subtle fade-up + hover lift, reduced-motion respected.
- Decisions: kept private + v3 token (not made public); essentialist uniform-square boxes (not variable masonry spans); ISR 60s + 30s client poll.
- Renderers for image/link/note/file kinds are coded but the board currently holds only video Embeds — add other block types on Are.na to see them.
