# stussysenik.com

A feed-style portfolio that ships twenty routes on every push to `master`.

**Reviewed 2026-11-27** · 2026-05-25 → 2026-07-14 · 75 commits

- **What it is** — SvelteKit 5 site with Sanity-backed posts, a command palette and a Vercel adapter.
- **Focus** — Present work, process and reading logs as one browsable personal surface.
- **Learning outcome** — Navigate the whole site from `Cmd+K`, switch themes and fonts, and read feeds in JSON or RSS.
- **Innovation** — Theme and font controls are Lit custom elements driven by XState machines, shared with a separate framework-free superrepo.
- **Build** — 50-day build, 75 commits

## Screenshots / evidence

![Portfolio home feed](static/screenshots/home.png)
![Works grid](static/screenshots/works.png)

## Run

```sh
bun install
bun run dev
bun run build
bun run check
bun run preview
```

## Details

- Deploy requires a team-author email: `git config user.email senik456@gmail.com && git config user.name mxzou`.
- `mdsvex` powers `/now`; UnoCSS handles the app shell; GSAP and Lenis drive motion.
- OpenSpec changes 002 and 003 track the token extraction and the live Lit migration.
