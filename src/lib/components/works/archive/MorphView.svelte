<script lang="ts">
    // The /works detail overlay ("the spread"): one work per page — live app +
    // authored text side by side. ← / → (keys, buttons, or the index rail)
    // flips to the previous/next work like turning a catalogue page; ✕ / Esc
    // returns to the index. The URL is the single source of truth: `selected`
    // is derived from the /works/[[slug]] param, every move here is a goto.
    import { gsap } from "gsap";
    import { goto } from "$app/navigation";
    import { visibleWorks, type Work } from "$lib/data/works";
    import WorkDetailPanes from "./WorkDetailPanes.svelte";
    import { label } from "$lib/styles/typography";
    import { motionEnabled, STEP_EASE } from "$lib/utils/motion";

    interface Props {
        selected?: Work | null;
    }
    let { selected = null }: Props = $props();

    // Lateral direction of the last prev/next switch; consumed once by slideIn.
    let slideDir = 0;

    let overlayEl = $state<HTMLDivElement | null>(null);

    const index = $derived(
        selected ? visibleWorks.findIndex((w) => w.slug === selected!.slug) : -1,
    );

    function show(w: Work, dir = 0) {
        slideDir = dir;
        goto(`/works/${w.slug}`, { noScroll: true, keepFocus: true });
    }

    function step(dir: 1 | -1) {
        if (index < 0) return;
        const n = visibleWorks.length;
        show(visibleWorks[(index + dir + n) % n], dir);
    }

    function closeView() {
        const leave = () => goto("/works", { noScroll: true, keepFocus: true });
        if (motionEnabled() && overlayEl) {
            gsap.to(overlayEl, {
                opacity: 0,
                scale: 0.985,
                duration: 0.2,
                ease: STEP_EASE,
                onComplete: leave,
            });
        } else {
            leave();
        }
    }

    // Morph in: the page grows into view from centre.
    function morphIn(node: HTMLElement) {
        if (!motionEnabled()) return;
        gsap.fromTo(
            node,
            { opacity: 0, scale: 0.94 },
            { opacity: 1, scale: 1, duration: 0.32, ease: STEP_EASE },
        );
    }

    // Lateral switch: the incoming page slides in from the ← / → direction.
    function slideIn(node: HTMLElement) {
        if (!motionEnabled() || slideDir === 0) return;
        gsap.fromTo(
            node,
            { opacity: 0, x: slideDir * 24 },
            { opacity: 1, x: 0, duration: 0.24, ease: STEP_EASE },
        );
        slideDir = 0;
    }

    const stepButton =
        "w-8 h-8 flex items-center justify-center shrink-0 font-mono text-sm text-text-muted hover:text-text transition-colors";

    // Lock background scroll and take over ←/→/Esc while the spread is open.
    $effect(() => {
        if (!selected) return;
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        function onKey(e: KeyboardEvent) {
            if (e.key === "Escape") closeView();
            else if (e.key === "ArrowRight") step(1);
            else if (e.key === "ArrowLeft") step(-1);
        }
        window.addEventListener("keydown", onKey);
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = prev;
        };
    });
</script>

{#if selected}
    <div
        bind:this={overlayEl}
        use:morphIn
        class="fixed inset-0 z-[2000] bg-bg pa3 flex flex-col gap-sm"
        role="dialog"
        aria-modal="true"
        aria-label={`${selected.title} — detail`}
    >
        <div class="flex items-baseline gap-sm shrink-0 pb-sm border-b border-color">
            <span class={label({ size: "2xs", color: "muted", upper: true })}
                >WORKS ▸ {selected.title}</span
            >
            <button
                type="button"
                onclick={closeView}
                aria-label="Close"
                class="ml-auto font-mono text-sm text-text-muted hover:text-text transition-colors"
                >✕</button
            >
        </div>
        <div class="flex-1 min-h-0">
            {#key selected.slug}
                <div use:slideIn class="h-full">
                    <WorkDetailPanes work={selected} />
                </div>
            {/key}
        </div>
        <!-- Index rail: quiet mono text over a hairline, no pills. -->
        <nav
            class="flex items-center gap-md pt-sm shrink-0 border-t border-color"
            aria-label="Projects"
        >
            <button
                type="button"
                onclick={() => step(-1)}
                aria-label="Previous work"
                class={stepButton}>←</button
            >
            <div class="flex gap-md overflow-x-auto min-w-0 flex-1">
                {#each visibleWorks as w, i (w.slug)}
                    <button
                        type="button"
                        onclick={() => show(w)}
                        class={`font-mono text-2xs uppercase tracking-wide whitespace-nowrap shrink-0 transition-colors ${
                            w.slug === selected.slug
                                ? "text-text underline underline-offset-4"
                                : "text-text-subtle hover:text-text"
                        }`}
                        >{String(i + 1).padStart(2, "0")} {w.title}</button
                    >
                {/each}
            </div>
            <span
                class={`${label({ size: "2xs", color: "subtle" })} tabular-nums shrink-0`}
                >{String(index + 1).padStart(2, "0")} / {String(visibleWorks.length).padStart(2, "0")}</span
            >
            <button
                type="button"
                onclick={() => step(1)}
                aria-label="Next work"
                class={stepButton}>→</button
            >
        </nav>
    </div>
{/if}
