<script lang="ts">
    /**
     * Right-rail Table of Contents — ported from the Quartz v4 TOC.
     *
     * Behaviour preserved from Quartz:
     *  - lists section anchors on the right of the page
     *  - scroll-spy: highlights the entry whose section is currently in view
     *    (IntersectionObserver, same idea as Quartz's toc.inline.ts)
     *  - collapsible header
     * Adapted to Svelte 5 runes + this site's design tokens.
     */
    import { onMount } from "svelte";

    interface Section {
        id: string;
        label: string;
    }

    let { sections }: { sections: Section[] } = $props();

    let activeId = $state(sections[0]?.id ?? "");
    let collapsed = $state(false);

    onMount(() => {
        // Track which section is in view. We pick the entry closest to the top
        // of the viewport that is currently intersecting.
        const visible = new Map<string, number>();

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        visible.set(entry.target.id, entry.boundingClientRect.top);
                    } else {
                        visible.delete(entry.target.id);
                    }
                }
                if (visible.size > 0) {
                    // closest-to-top wins
                    activeId = [...visible.entries()].sort(
                        (a, b) => Math.abs(a[1]) - Math.abs(b[1]),
                    )[0][0];
                }
            },
            { rootMargin: "-20% 0px -70% 0px", threshold: 0 },
        );

        for (const s of sections) {
            const el = document.getElementById(s.id);
            if (el) observer.observe(el);
        }
        return () => observer.disconnect();
    });

    function jump(e: MouseEvent, id: string) {
        e.preventDefault();
        const el = document.getElementById(id);
        if (!el) return;
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", `#${id}`);
        activeId = id;
    }
</script>

<nav class="toc" class:collapsed aria-label="Table of contents">
    <button
        type="button"
        class="toc-header"
        aria-expanded={!collapsed}
        onclick={() => (collapsed = !collapsed)}
    >
        <span class="toc-title">CONTENTS</span>
        <svg
            class="toc-fold"
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
        >
            <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
    </button>

    <ul class="toc-list">
        {#each sections as s}
            <li>
                <a
                    href={`#${s.id}`}
                    class="toc-link"
                    class:in-view={activeId === s.id}
                    onclick={(e) => jump(e, s.id)}>{s.label}</a
                >
            </li>
        {/each}
    </ul>
</nav>

<style>
    .toc {
        position: fixed;
        top: 50%;
        right: var(--space-lg);
        transform: translateY(-50%);
        z-index: 30;
        display: flex;
        flex-direction: column;
        gap: var(--space-xs);
        max-width: 14rem;
        padding: var(--space-sm) var(--space-md);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        background: color-mix(in srgb, var(--color-bg) 80%, transparent);
        backdrop-filter: blur(8px);
        opacity: 0.55;
        transition:
            opacity 0.2s ease,
            transform 0.2s ease;
    }
    .toc:hover {
        opacity: 1;
    }

    .toc-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--space-sm);
        width: 100%;
        background: none;
        border: none;
        padding: 0;
        cursor: pointer;
        color: var(--color-text-subtle);
    }
    .toc-title {
        font-family: var(--font-mono);
        font-size: var(--font-size-2xs);
        letter-spacing: 0.08em;
    }
    .toc-fold {
        transition: transform 0.2s ease;
        flex-shrink: 0;
    }
    .toc.collapsed .toc-fold {
        transform: rotate(-90deg);
    }

    .toc-list {
        display: flex;
        flex-direction: column;
        gap: var(--space-2xs);
        margin: 0;
        padding: 0;
        list-style: none;
        overflow: hidden;
        max-height: 60vh;
        transition:
            max-height 0.25s ease,
            opacity 0.2s ease,
            margin 0.2s ease;
    }
    .toc.collapsed .toc-list {
        max-height: 0;
        opacity: 0;
        margin-top: calc(-1 * var(--space-xs));
    }

    .toc-link {
        display: block;
        font-family: var(--font-mono);
        font-size: var(--font-size-xs);
        line-height: 1.5;
        color: var(--color-text-muted);
        text-decoration: none;
        padding-left: var(--space-sm);
        border-left: 2px solid transparent;
        transition:
            color 0.15s ease,
            border-color 0.15s ease,
            transform 0.15s ease;
    }
    .toc-link:hover {
        color: var(--color-text);
    }
    .toc-link.in-view {
        color: var(--color-accent);
        border-left-color: var(--color-accent);
        transform: translateX(2px);
    }

    /* The TOC overlaps content on narrow viewports — hide it there. */
    @media (max-width: 1200px) {
        .toc {
            display: none;
        }
    }
</style>
