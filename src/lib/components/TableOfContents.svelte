<script lang="ts">
    /**
     * Right-rail Table of Contents — ported from the Quartz v4 TOC.
     *
     * Behaviour preserved from Quartz:
     *  - lists section anchors on the right of the page
     *  - scroll-spy: highlights the entry whose section is currently in view
     *    (IntersectionObserver, same idea as Quartz's toc.inline.ts)
     *  - collapsible header
     * Styled entirely with UnoCSS / Tachyons-style utilities + theme tokens.
     * Hidden below 1200px so it never overlaps content on tablet/mobile —
     * the top nav covers navigation there.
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

<nav
    class="hidden xl:flex fixed right-lg top-1/2 -translate-y-1/2 z-30 flex-col gap-xs max-w-56 px-md py-sm border border-color rounded-md bg-surface/85 backdrop-blur-[8px] opacity-60 hover:opacity-100 transition-opacity duration-200"
    aria-label="Table of contents"
>
    <button
        type="button"
        class="flex items-center justify-between gap-sm w-full bg-transparent border-none p-0 cursor-pointer text-subtle"
        aria-expanded={!collapsed}
        onclick={() => (collapsed = !collapsed)}
    >
        <span class="font-mono text-2xs tracking-wider">CONTENTS</span>
        <svg
            class={`shrink-0 transition-transform duration-200 ${collapsed ? "-rotate-90" : ""}`}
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

    <ul
        class={`flex flex-col gap-2xs m-0 p-0 list-none overflow-hidden transition-all duration-200 ${collapsed ? "max-h-0 opacity-0" : "max-h-[60vh] opacity-100"}`}
    >
        {#each sections as s}
            <li>
                <a
                    href={`#${s.id}`}
                    class={`block font-mono text-xs leading-normal no-underline pl-sm border-l-2 transition-all duration-150 ${
                        activeId === s.id
                            ? "text-accent border-accent translate-x-0.5"
                            : "text-muted border-transparent hover:text-text"
                    }`}
                    onclick={(e) => jump(e, s.id)}>{s.label}</a
                >
            </li>
        {/each}
    </ul>
</nav>
