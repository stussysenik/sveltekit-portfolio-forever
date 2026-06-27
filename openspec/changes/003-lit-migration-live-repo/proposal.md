# 003: Lit Migration Live Repo

## Context
Per user request, we are bringing the OpenSpec 002 (Lit Design System Superrepo) goal directly into the live `sveltekit-portfolio-forever` repository. This means incrementally converting core UI Svelte components into Lit Web Components. Svelte will continue to act as the application orchestrator while Lit handles the low-level UI primitives.

## Scope
- Port `ThemeSwitcher.svelte` to `x-theme-switcher.ts`
- Port `FontSwitcher.svelte` to `x-font-switcher.ts`
- Provide wrappers or direct `onMount` dynamic imports to avoid SSR `customElements` errors in SvelteKit.
- No styling degradation or regressions.

## Architecture
Lit elements live in `src/lib/components/ui/` and are dynamically imported in Svelte files to avoid SSR issues with `customElements.define`.
