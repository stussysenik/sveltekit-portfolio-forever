# stussysenik.com

Personal portfolio for Stüssy Senik — live at **[stussysenik.com](https://stussysenik.com)**.

---

## The project in 1 minute

A SvelteKit 5 portfolio that deploys to Vercel on every push to `master`.

```sh
git clone git@github.com:stussysenik/sveltekit-portfolio-forever
bun install
bun run dev        # → http://localhost:5173
```

**Push to deploy:**
```sh
git push origin master   # Vercel auto-builds; no vercel --prod needed
```

> **One gotcha:** Vercel requires commit authors to be team members of *senik's playground*.
> If you cloned fresh, run `git config user.email senik456@gmail.com && git config user.name mxzou`
> before committing — otherwise the push succeeds but the deploy is silently blocked.

---

## In 10 minutes

### Stack

| Layer | Tech |
|---|---|
| Framework | SvelteKit 2 + Svelte 5, TypeScript strict |
| Styling | UnoCSS (app-shell layout) + CSS custom properties (design tokens) |
| State | XState 5 machines: theme, font, command palette, highlight |
| CMS | Sanity v3 — blog posts, works, experiments |
| Animation | GSAP + Web Animations API |
| Markdown | mdsvex (`/now`, `/markdown`) |
| Deployment | `@sveltejs/adapter-vercel`, `bun` as package manager |

### Pages

| Route | What it is |
|---|---|
| `/` | Feed-style home: works list, process cycle, photo grid, now-line, CV preview |
| `/works` | Full portfolio grid with iframe embeds at desktop viewport |
| `/cv` | Résumé — education, experience, links |
| `/blog` | Sanity-backed posts |
| `/now` | mdsvex single-page: what I'm doing right now |
| `/process` | Design/engineering process cycle emblem |
| `/labs` | In-progress experiments landing |
| `/experiments` | Sanity-backed experiment cards |
| `/likes` | Are.na-synced channels: photos, videos, miscellaneous |
| `/photography` | Photo log |
| `/story` | Long-form narrative |
| `/talks` | Speaking list |
| `/books` `/movies` | Reading/watching log |
| `/terminal` `/os` | Terminal and OS personality pages |
| `/gallery` `/content` `/minor` | Auxiliary pages |
| `/api/cv-request` | Server endpoint — CV gated delivery |
| `/feed.json` `/feed.xml` | RSS/JSON feeds |

### Key features

- **Command palette** — `Ctrl+K` (Linux/Windows) / `Cmd+K` (Mac), or `open-command-palette` custom event. Fuzzy-searches all pages.
- **Theme switcher** — light / full-black dark / terminal green, persisted to `localStorage`. XState machine wrapped in a **Lit Web Component** (`<x-theme-switcher>`) drives `data-theme` on `:root`.
- **Font switcher** — 3 faces (Inter, mono, slab), XState-driven, persisted via a **Lit Web Component** (`<x-font-switcher>`).
- **Home feed snap-scroll** — mobile only, `scroll-snap-type: y proximity` so each feed section settles into view cleanly. Desktop stays free.
- **Research footnote** — hero tagline has a `*` button; hovering/tapping reveals current interests as a margin note.
- **Works highlights** — rows with a highlight value ≥1 render as coloured chips (electric green → red scale) with theme-safe ink.
- **InstitutionCard** — education entries with a `wikipedia` field show an inline hover-preview card.
- **Time & Backend Utilities** — Integration-ready `Temporal` API utilities for exact, timezone-aware dates, plus Convex client configuration mapping.
- **Agentic Capabilities** — A local Model Context Protocol (`mcp.json`) configuration providing deterministic terminal and file-system capabilities to AI agents directly within the workspace.

---

## 10 minutes+

### Design token architecture (OpenSpec 002 — in progress)

This repo is being evolved in parallel with a **superrepo at `/data/forever`** via [OpenSpec](openspec/AGENTS.md).
The goal: extract the design system into framework-free packages so the same tokens + primitives can be consumed
by SvelteKit, Eleventy, Astro, and plain HTML with zero re-authoring.

Current state (Phases 1 + 2 complete, Phase 3 in progress):

```
/data/forever/
├── packages/
│   ├── tokens/      CSS custom properties lifted from app.css :root
│   ├── core/        XState machines + CVA variants + utils (no framework import)
│   └── ui-lit/      Lit 3 custom elements: <x-theme-switcher>, <x-font-switcher>,
│                    <x-command-palette>, <x-table-of-contents>, <x-button>, <x-badge>,
│                    <x-card>, <x-tag>, <x-divider>
└── apps/
    └── sveltekit/   absorbed copy of this repo; thin Svelte wrappers over <x-*>
```

The live deployed repo (this one) previously shipped unchanged, but via **OpenSpec 003**, the Lit Web Component primitives (`<x-theme-switcher>`, `<x-font-switcher>`, `<x-badge>`) have been integrated directly into the live SvelteKit app, achieving the hybrid framework-agnostic architecture.
See [`openspec/changes/003-lit-migration-live-repo/tasks.md`](openspec/changes/003-lit-migration-live-repo/tasks.md) for the active Lit migration tasks and phase results.

### Vercel deploy details

- Project: `sveltekit-portfolio-forever`, team: `senik's playground`
- Production branch: `master` — push = deploy, no CLI command needed
- `vercel ls` shows `UNKNOWN` for blocked deploys; real state requires the API:

```sh
# diagnose a stuck deploy
curl -s "https://api.vercel.com/v6/deployments?projectId=$PID&teamId=$TEAM&limit=5" \
  -H "Authorization: Bearer $TOKEN"
```

A `readyStateReason` of "Git author … must have access to the team" means the author-email gate.
Fix: `git config user.email senik456@gmail.com`.

### AI pair programming with aider

Configured via `.aider.conf.yml` — `claude-sonnet-4-6`, diff edit format, auto-commits off, watch mode on.

```sh
uv tool install --force --python python3.12 aider-chat@latest
# put ANTHROPIC_API_KEY=sk-ant-... in .env (gitignored)
aider src/routes/now/+page.md
```

In `.svelte`/`.ts` files, append `// AI!` to any comment and save — aider acts on it in watch mode.
Aider does not auto-commit; review edits and commit yourself.

### OpenSpec workflow

Spec-first change management: proposals live in `openspec/changes/<id>/` before any code changes.
Active specs: `openspec/project.md`. Completed specs move to `openspec/archive/`.

### Local dev commands

```sh
bun run dev          # dev server
bun run build        # production build (adapter-vercel)
bun run check        # svelte-check + typecheck
bun run preview      # preview the build locally
```
