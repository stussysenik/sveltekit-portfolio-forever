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
