# Design: 002-lit-design-system-superrepo

Decision trail from the grilling session. Each decision lists what was considered and
why the alternative was rejected, so future-me doesn't re-litigate it.

## D1 — Is cross-framework portability real, or hypothetical?

**Decided: real.** Evidence in-repo and on disk:

- sibling `~/eleventy-portfolio-forever`
- commit `486dd4c` — "BYOA three-stack untangle + **Next.js demo** on /works"
- `astro-portfolio-forever` referenced as prod in `uno.config.ts` comments
- this `sveltekit-portfolio-forever`

This is the **"forever" pattern**: the same portfolio rebuilt across frameworks. That is
the textbook case for Web Components. (Had there been no second consumer, the
recommendation would have been *don't* — a solo SvelteKit-only portfolio pays 100% of
Lit's cost for 0% of its payoff.)

## D2 — What is the styling contract?

**Decided: CSS custom-property tokens.** A portable component cannot assume the host has
UnoCSS (Astro/Eleventy/Next won't have `uno.config.ts`). UnoCSS atomic/attributify CSS is
a global sheet that **does not cross the Shadow DOM boundary**; CVA strings like
`'inline-flex pa3 bg-surface'` resolve to nothing in a shadow root.

What *does* cross: **inherited custom properties**. So tokens are the contract; utilities
are not. `src/app.css :root` is ~90% of the token sheet already.

- Rejected: "keep UnoCSS inside the components." Incoherent across frameworks.
- Rejected: disabling Shadow DOM (`createRenderRoot(){return this}`) to keep UnoCSS —
  throws away the only thing Lit buys (encapsulation/portability).

## D3 — Authoring model inside the DS: semantic-CVA vs UnoCSS extraction

**Decided: semantic-CVA + token CSS.** CVA keeps doing the `props → class` *logic* and the
ergonomic variant API, but emits **semantic** class names defined in `static styles`:

```ts
const button = cva('btn', {
  variants: { variant: { primary: 'btn--primary', ghost: 'btn--ghost' },
              size:    { sm: 'btn--sm', md: 'btn--md' } },
  defaultVariants: { variant: 'primary', size: 'md' },
});

static styles = css`
  .btn { font: inherit; border-radius: var(--radius-sm); transition: all var(--dur-normal); }
  .btn--primary { background: var(--color-accent); color: var(--color-bg); }
  .btn--ghost   { background: transparent; border: 1px solid var(--color-border); }
  .btn--sm { padding: var(--space-xs) var(--space-sm); }
  .btn--md { padding: var(--space-sm) var(--space-md); }
`;
```

- Rejected (deferred): **build-time per-component UnoCSS extraction** into constructable
  stylesheets so attributify/tachyons authoring survives. UnoCSS has no native
  per-shadow-root extractor; it means a bespoke Vite transform that breaks on every UnoCSS
  major. Only revisit if, after ~3–4 hand-built components, attributify is genuinely missed.

## D4 — Tachyons and platform primitives = "full potential"

The platform primitives are what the atomic classes *approximated*; going Lit puts us
directly on the platform.

- **Tachyons** snap-grid keeps its values as `--space-*` tokens inside components; stays as
  real `pa3 mt5` attributify in **app-shell light DOM** only. Lives in two forms.
- **Container queries** replace `md:`/`xl:` viewport utilities — a portable component should
  respond to its own container, not the screen:
  `:host { container-type: inline-size } … @container (min-width: 30rem) { … }`.
- **ResizeObserver / rAF** → Lit reactive controllers (auto connect/disconnect), e.g.
  `@lit-labs/observers` `ResizeController`; replaces leak-prone `onMount` listeners.
- **Easing curves** already in `variants.ts` (`spring`, `glitch`, `snap-back` cubic-beziers)
  map onto the Web Animations API inside the shadow root — portable motion without GSAP for
  the simple cases.

## D5 — Which components cross to Lit? (the partition)

**Decided cut line: "do I rebuild this in every forever-incarnation?" → Lit;
"is it bound to this app's data / SSR-critical content?" → native Svelte.**

The earlier "dumb vs stateful" cut was **wrong**: `xstate` core is portable; only the
`@xstate/svelte` binding is Svelte-specific, replaceable by a reactive controller. So
stateful chrome is a *good* Lit candidate.

- **→ Lit:** Button, Badge, Card, Tag, Divider, layout atoms, `CommandPalette`,
  `ThemeSwitcher`, `FontSwitcher`, `TableOfContents` — re-authored every rebuild.
- **→ native Svelte (no second consumer / SSR-critical):** `PortableTextCode/Image/Math`
  (Sanity + `@portabletext/svelte`), `Ascii*` + `WaveformPlayer` (canvas/rAF/audio toys),
  GSAP set-pieces (`ProcessCycle`, `Elevator`), `RequestCv` (form-associated).

- Rejected: **"why not all?"** Fails on SSR, not effort. SSR-critical, data-bound content
  in Shadow DOM (no Declarative Shadow DOM) ships as empty custom elements in the initial
  HTML → FOUC + real SEO hit on a *portfolio* → the one category that gains no portability.

## D6 — SSR posture

**Decided: client-only Lit + partition** (do **not** wire `@lit-labs/ssr` now).

- Lit primitives client-upgrade; **content lives in light-DOM slots** so it SSRs into the
  HTML and keeps host styling — only chrome upgrades.
- Rejected (deferred): Declarative-Shadow-DOM SSR glue per host. It re-couples the DS to
  each framework's SSR pipeline — the very coupling Lit is meant to escape. Revisit only if
  a host makes a content component genuinely portable.

## D7 — The right unit to share, so "SvelteKit benefits most"

**Decided: share the core (tokens + machines + variants + utils); keep views native;
Lit is one optional view target.**

Tension named: the best experience *inside* SvelteKit is **native Svelte** (free SSR, runes,
no shadow friction). A Lit element in SvelteKit is always a slight downgrade vs native.
"Everything in Lit" makes the flagship pay so the periphery can exist.

Resolution: the expensive re-authored layer is **logic + tokens**, not markup (a button
template is ~10 lines anywhere). Share that; render natively per host. SvelteKit keeps
native Svelte → benefits most, and still stops re-writing machines/scales every rebuild.

## D8 — Rendering ergonomics

- Easy case is just HTML: `<x-button variant="primary">Save</x-button>`.
- **Slots SSR**: `<x-card><h3>{title}</h3></x-card>` — slotted children are light DOM →
  present in server HTML, styled by the host, SEO-safe. Only chrome upgrades.
- **One constraint**: attributes are strings; pass flat attributes + slots, not big objects.
- **Thin Svelte wrapper** restores idiomatic ergonomics in the flagship:

```svelte
<!-- apps/sveltekit/lib/ui/Button.svelte -->
<script>
  let { variant = 'primary', size = 'md', onclick, children } = $props();
</script>
<x-button {variant} {size} on:click={onclick}>{@render children()}</x-button>
```

App code imports `Button.svelte` and never sees the Web Component seam. Other hosts
(Eleventy) use `<x-button>` raw.

## D9 — Where the centralized place lives

**Decided: a new `forever/` superrepo — Turborepo over bun workspaces — built fresh, not
in this repo.** Most "centralized + elegant" for a solo dev: one `bun install`, change a
token once, every app sees it, no publishing dance.

- Rejected: **published npm packages** across separate repos — versioning/release ceremony,
  not elegance.
- Rejected: **stay single-repo** with a hardened `lib/` boundary — other forever-repos can't
  reach it, so it doesn't serve the pattern.

Note: **Turbo ≠ centralization** — bun workspaces do the linking; Turbo adds task pipeline +
cache and is used mainly as the `create-turbo` generator at this scale.

```
forever/
├─ packages/
│  ├─ tokens/    tokens.css + scale data            (from src/app.css :root)
│  ├─ core/      xstate machines · CVA maps · utils  (from src/lib/{machines,styles,utils})
│  └─ ui-lit/    Lit primitives + chrome
└─ apps/
   ├─ sveltekit/  ← THIS app, absorbed later. native Svelte over core. SSR intact.
   ├─ astro/
   └─ eleventy/
```

## D10 — Proof-slice gate

**Decided: `ThemeSwitcher` vertical slice is the pass/fail bar**, consuming real pieces in a
real SvelteKit probe app. Criteria in `proposal.md` → "The proof slice." Toy buttons don't
count (the toy-app trap). Absorb the real app only after it passes.

## Open question — RESOLVED (2026-06-25)

- Physical location of `forever/` on disk. **Decided: `/data/forever`** — a sibling to
  `/data/sveltekit-portfolio-forever`, on the same disk. Keeps the superrepo next to the
  flagship it will later absorb, and on the same volume so a future `git mv`/move of this
  repo into `apps/sveltekit` is cheap. (The `eleventy-portfolio-forever` sibling lives under
  `~/`, but the SvelteKit flagship is the one being absorbed first, so `/data` wins.)

## D11 — Build-time deviations from the plan (recorded so future-me knows why)

Two pragmatic choices made while building Phase 1, neither changing the thesis:

1. **Probe app hand-authored, not `bun create svelte`.** The `sv`/`bun create svelte` wizard
   is interactive; a hand-written `svelte.config.js` + `vite.config.ts` over the *same* real
   `@sveltejs/kit` 2.57 / svelte 5.55 / vite 8 gives identical real SSR without the prompts.
   The toy-app trap is about *fake pieces*; every piece here is real (real tokens, real
   machine, real Lit element, real SSR). Used `adapter-node` (not `adapter-vercel`) so the
   proof runs as a local `node build` server — equivalent SSR semantics.
2. **Lit authored decorator-free; packages built with `tsc` to `dist/`.** Avoids coupling
   every consuming host to `experimentalDecorators`/`useDefineForClassFields` tsconfig, and
   shipping compiled JS sidesteps Vite's monorepo TS-in-`node_modules` transpilation edge.
   CVA is deferred to Phase 2 — a single primitive doesn't need a variant map yet; `static
   styles` semantic classes suffice and prove the token contract.
