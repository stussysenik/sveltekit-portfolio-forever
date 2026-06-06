# Lessons

## 2026-06-06 — Diagnose the deploy/hosting layer before the UI layer

**Mistake:** Given a screenshot of `stussysenik.com` rendering the BYOA guest app, I assumed the
problem was the app's nav UI ("clean layout navigation") and spent two turns brainstorming nav
information-architecture and a demo "try it" pop-up. The real problem was a **domain/project
collision**: the apex `stussysenik.com` was serving the BYOA Vercel project instead of the
portfolio (two projects claiming the same domain).

**Rule:** When a screenshot shows the *wrong page/app* at a URL, read the **URL bar and deploy
topology first** — DNS, which Vercel project owns the domain, response headers (`x-app-version`,
`server`, `x-matched-path`) — before critiquing the UI. "Wrong content at this domain" is a
routing/hosting bug, not a design bug. Confirm with `curl -I` + `dig` + (if available)
`vercel domains ls` before proposing any fix.

**Rule:** Don't propose a third interpretation after two corrections — stop, present measured
findings, and ask the user one precise question.

## 2026-06-07 — Agree on the wireframe before building; never replace what works

**Mistake:** For the /works artist-statement feature I jumped to implementation and *replaced
the existing grid* with a full master/detail layout. The user: "this is horrible it shouldn't
break our grid... use visual prototype to first agree on the exact wireframes use ascii."

**Rule:** Before building UI, present ASCII wireframes of the candidate layouts and get explicit
agreement. The brainstorming hard-gate is real — design first, code second.

**Rule:** Never delete/replace a component the user values (the grid). Add alongside it.

**Rule (organization):** Experimental/comparison code is expected and welcome, but it MUST be
cleanly labeled and organized — banner comments, a dedicated `works-lab/` dir, a README, an
on-screen EXPERIMENTAL marker, and not linked from nav. "Anything that's not organized is junk."

**Rule (cost):** For expensive multi-step builds, write an OpenSpec proposal first
(`openspec/changes/NNN-slug/`) so scope is agreed before burning tokens.

**Direction:** The aligned /works vision is a shared-element MORPH — grid card → expands to a
full-viewport master/detail (live site + statement) with a master rail — using the site's
`STEP_EASE`. See `openspec/changes/001-works-interaction-prototypes/`.
