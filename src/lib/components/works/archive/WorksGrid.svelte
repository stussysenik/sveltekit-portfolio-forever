<script lang="ts">
    // The /works master grid. Every card follows one skeleton — live tile,
    // title · category, one-liner, stack chips — so the layout is learned on
    // card #1 and every card after is free information.
    //
    // Cards are real <a href="/works/[slug]"> links (shareable, crawlable at
    // prerender time, cmd-clickable); `onselect` fires alongside the SPA
    // navigation with the card's rect so the detail view can morph from it.
    import { onMount } from "svelte";
    import { convex } from "$lib/utils/convex";
    import { visibleWorks, type Work } from "$lib/data/works";
    import { text, label } from "$lib/styles/typography";

    interface Props {
        onselect?: (work: Work, rect: DOMRect) => void;
        activeSlug?: string | null;
    }
    let { onselect, activeSlug = null }: Props = $props();

    /** How many stack chips a card shows before "+n". */
    const CARD_CHIPS = 4;

    // One rule, no exceptions: every embed renders at a fixed logical desktop
    // viewport, then scales uniformly to fill its 16:10 tile. The result is the
    // *same full desktop composition*, framed identically at every screen size —
    // instead of each iframe rendering at the tile's own width and collapsing to
    // a different (mobile-ish) layout per breakpoint. 1280×800 is exactly 16:10,
    // so the scaled frame fills the tile with no letterboxing.
    const EMBED_VIEWPORT = 1280;

    function embedStyle(work: Work): string {
        const w = work.viewport ?? EMBED_VIEWPORT;
        const h = Math.round((w * 10) / 16);
        // The scale ratio (tile width ÷ logical width) is supplied per-tile by
        // the `frameScale` action below as --embed-scale. CSS scale() needs a
        // unitless number, which container-query units can't provide — so a
        // ResizeObserver measures the tile and writes the ratio directly.
        return `width:${w}px;height:${h}px;transform:scale(var(--embed-scale,${(420 / w).toFixed(4)}));transform-origin:top left;`;
    }

    // Keep every embed framed to its tile: measure the tile's width and write
    // (width ÷ logical viewport) as --embed-scale, which the iframe transform
    // reads. Re-runs on any resize, so the frame stays perfect at every width.
    function frameScale(node: HTMLElement, viewport: number) {
        const update = () =>
            node.style.setProperty(
                "--embed-scale",
                String(node.clientWidth / viewport),
            );
        const ro = new ResizeObserver(update);
        ro.observe(node);
        update();
        return { destroy: () => ro.disconnect() };
    }

    // Controlled, chronological loading: tiles reveal strictly in order,
    // top-to-bottom. Only the tile at `gate` (and everything before it) is
    // allowed to start loading; the next one starts only once the current one
    // *settles* — onload, onerror, or a timeout. This keeps the reveal ordered
    // and stops a single blocked/missing embed from spinning forever.
    let loaded: Record<number, boolean> = $state({});
    let errored: Record<number, boolean> = $state({});
    let gate = $state(0);

    function settle(i: number) {
        if (loaded[i]) return;
        loaded[i] = true;
        if (i >= gate) gate = i + 1; // open the gate for the next tile in sequence
    }

    function fail(i: number) {
        errored[i] = true; // a blocked embed → calm launch tile, not an endless shimmer
        settle(i);
    }

    // Safety valve: a cross-origin iframe (or a 500'd preview) may never fire
    // onload. Give the active tile a grace period, then advance so the chain
    // can't stall the tiles below it.
    $effect(() => {
        const active = gate;
        if (active >= visibleWorks.length || loaded[active]) return;
        // Launch tiles have no async embed to wait on — settle them at once so
        // the chain flows straight through instead of burning the grace period.
        const delay = visibleWorks[active].embed === "launch" ? 0 : 5000;
        const t = setTimeout(() => settle(active), delay);
        return () => clearTimeout(t);
    });

    function handleClick(e: MouseEvent, w: Work) {
        // Plain left-click only — modified clicks keep native new-tab behavior.
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
            return;
        const rect = (e.currentTarget as HTMLElement)
            .querySelector(".embed-frame")!
            .getBoundingClientRect();
        onselect?.(w, rect);
    }

    let workColors = $state<Record<string, string>>({});

    onMount(() => {
        workColors = convex.getWorkColors();
        const handleUpdate = (e: Event) => {
            workColors = (e as CustomEvent).detail;
        };
        window.addEventListener("convex:update", handleUpdate);
        return () =>
            window.removeEventListener("convex:update", handleUpdate);
    });
</script>

<div class="grid grid-cols-1 md:grid-cols-2 gap-xl">
    {#each visibleWorks as work, i (work.slug)}
        <a
            href={`/works/${work.slug}`}
            onclick={(e) => handleClick(e, work)}
            class="group flex flex-col gap-sm no-underline text-left"
            aria-current={activeSlug === work.slug ? "page" : undefined}
        >
            <div
                use:frameScale={work.viewport ?? EMBED_VIEWPORT}
                class={`embed-frame relative aspect-[16/10] rounded-md overflow-hidden border bg-surface shadow-sm transition-all
                    ${activeSlug === work.slug ? "border-accent ring-2 ring-accent-subtle" : "border-color group-hover:shadow-md"}`}
                style={workColors[work.title]
                    ? `border-color: ${workColors[work.title]}; box-shadow: 0 0 12px ${workColors[work.title]}55;`
                    : ""}
            >
                {#if work.embed === "iframe" && !errored[i]}
                    {#if i <= gate}
                        <iframe
                            src={work.url}
                            title={work.title}
                            loading="lazy"
                            sandbox="allow-scripts allow-same-origin"
                            referrerpolicy="strict-origin-when-cross-origin"
                            class="absolute inset-0 border-none pointer-events-none"
                            style={embedStyle(work)}
                            onload={() => settle(i)}
                            onerror={() => fail(i)}
                            tabindex="-1"
                        ></iframe>
                    {/if}
                    <div
                        class="absolute inset-0 z-2 transition-colors group-hover:bg-black/10"
                    ></div>
                {:else}
                    <!-- Gated / broken embed: a calm placeholder, never an auth
                         screen or a dead frame. Detail view offers the launch. -->
                    <div
                        class="absolute inset-0 flex flex-col items-center justify-center gap-xs bg-bg-alt"
                    >
                        <span
                            class={label({
                                size: "2xs",
                                color: "subtle",
                                upper: true,
                            })}>live app</span
                        >
                        <span
                            class="font-mono text-2xs text-text-subtle group-hover:text-accent transition-colors"
                            >open →</span
                        >
                    </div>
                {/if}
                {#if !loaded[i]}
                    <div class="absolute inset-0 bg-bg-alt z-1">
                        <div
                            class="absolute inset-0 bg-gradient-to-r from-transparent via-surface to-transparent bg-[length:200%_100%] animate-shimmer"
                        ></div>
                    </div>
                {/if}
            </div>
            <!-- Card skeleton: identical on every card — title, then one quiet
                 mono metadata line (no. · category · materials). Editorial
                 register: typography does the hierarchy, not pills. -->
            <div class="flex flex-col gap-2xs px-xs">
                <span
                    class={text({
                        size: "sm",
                        weight: "medium",
                        color: "text",
                    })}>{work.title}</span
                >
                <span
                    class="font-mono text-2xs uppercase tracking-wide text-text-subtle truncate"
                    >{[
                        String(i + 1).padStart(2, "0"),
                        work.category,
                        ...(work.materials?.slice(0, CARD_CHIPS) ?? []),
                    ]
                        .filter(Boolean)
                        .join(" · ")}</span
                >
            </div>
        </a>
    {/each}
</div>

<style>
    @keyframes shimmer {
        0% {
            background-position: 200% 0;
        }
        100% {
            background-position: -200% 0;
        }
    }
    .animate-shimmer {
        animation: shimmer 1.8s ease-in-out infinite;
    }
</style>
