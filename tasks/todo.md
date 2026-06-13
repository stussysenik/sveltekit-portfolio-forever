# Hybrid blog (SSG markdown + Sanity) with unified design system — 2026-06-13

## Context

`/blog` currently only lists Sanity CMS posts. Goal: author posts as local
markdown files (SSG, compiled by mdsvex at build time) AND via Sanity, merged
into one feed and rendered through one shared layout so the two sources are
visually indistinguishable. Also: make the green "available" footer status a
visibly pulsating chip.

```mermaid
flowchart TD
    A[Markdown files in src/lib/posts/content] -->|mdsvex + import.meta.glob| B[Unified BlogPostMeta]
    C[Sanity CMS posts] -->|GROQ fetch at prerender| B
    B --> D[/blog index — one card design/]
    B --> E{slug source?}
    E -->|markdown| F[Svelte component body]
    E -->|sanity| G[PortableText body]
    F --> H[PostLayout.svelte — shared header, prose styles, footer]
    G --> H
```

## Plan

- [x] 1. `src/lib/posts/types.ts` — unified `BlogPostMeta` type
- [x] 2. `src/lib/posts/meta.ts` — eager frontmatter + word-count loader (server)
- [x] 3. `src/lib/posts/load.ts` — lazy component loader for post pages (universal)
- [x] 4. Demo markdown post in `src/lib/posts/content/`
- [x] 5. `PostLayout.svelte` — shared post shell + prose styles (extracted from [slug] page, design unchanged)
- [x] 6. `/blog/+page.server.ts` — merge + sort both sources; fix Sanity read-time via GROQ word count
- [x] 7. `/blog/+page.svelte` — consume unified meta; tokenize hardcoded tag color
- [x] 8. `/blog/[slug]/+page.server.ts` + new `+page.ts` — route slug to the right source
- [x] 9. `/blog/[slug]/+page.svelte` — PostLayout wrapping PortableText | markdown component
- [x] 10. ShellFooter — pulsating dot (pill chip reverted per user feedback; reduced-motion respected)
- [x] 11. Verify: build + visual check in browser

### Round 2 (user feedback + Substack apparatus)

- [x] `feed.server.ts` — shared merged feed; `adjacentPosts()` for older/newer nav
- [x] PostLayout: reading progress bar, byline, DOM-derived TOC (reuses TableOfContents),
      share row (copy/X/email), older↔newer nav, subscribe box
- [x] `/feed.xml` + `/feed.json` — real prerendered feeds (were 404s the head already linked)
- [x] Kitchen-sink reference post `anatomy-of-a-note` (markdown now; Sanity twin via
      `scripts/seed-sanity-anatomy.ts`, needs SANITY_WRITE_TOKEN — same slug, markdown shadows
      CMS until the .md is deleted)
- [x] `PortableTextCode.svelte` — CMS code blocks render like markdown ones
- [x] LaTeX: remark-math@3 + rehype-katex@6 (v5/v7 silent no-op with mdsvex 0.12), KaTeX CSS
      scoped to PostLayout — build-time math, zero client JS
- [x] Footer: pill reverted to plain pulsing dot; divider middot designed as a unit
- [x] Header: likes dropdown anchors under the whole "likes ▾" unit, children get └ ticks
- [x] `docs/sanity-studio-blog.md` — focused Studio schema (code-input, hotspot, trimmed styles)

## Review

- Both sources flow through one `BlogPostMeta` + one `PostLayout`; cards and post pages are
  identical regardless of source. Verified headlessly (playwright-cli) — index, markdown post,
  Sanity post, math section, TOC scroll-spy, share/nav/subscribe footer: 0 console errors.
- Markdown wins slug collisions → the seeded Sanity twin takes over by deleting the .md.
- Read time now real for Sanity cards via GROQ `count(string::split(pt::text(body), " "))`.
- Hardcoded `oklch(0.932 0.042 264)` tag backgrounds → theme-aware `--color-accent-subtle`.
- Outstanding (needs user): run the seed script with a write token; optionally add
  `@sanity/code-input` to the Studio per docs/sanity-studio-blog.md.

---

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
