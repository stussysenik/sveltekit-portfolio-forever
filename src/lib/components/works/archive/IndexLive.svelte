<script lang="ts">
    // PROTOTYPE VARIANT B — "live": Cargo index + canvas. Row list on the
    // left; the hovered/focused row renders LIVE in one persistent pane on the
    // right — exactly one iframe alive at a time. Click → the spread. On
    // mobile the pane is hidden and this degrades to the pure list.
    import { visibleWorks, type Work } from "$lib/data/works";
    import { label } from "$lib/styles/typography";

    let preview = $state<Work>(visibleWorks[0]);

    const col = "font-mono text-2xs uppercase tracking-wide";
</script>

<div class="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-xl items-start">
    <div>
        {#each visibleWorks as w, i (w.slug)}
            <a
                href={`/works/${w.slug}`}
                onmouseenter={() => (preview = w)}
                onfocus={() => (preview = w)}
                class={`group flex items-baseline gap-md py-sm border-b border-color no-underline transition-colors ${
                    preview.slug === w.slug ? "bg-bg-alt" : ""
                }`}
            >
                <span class={`${col} text-text-subtle tabular-nums w-8 shrink-0`}
                    >{String(i + 1).padStart(2, "0")}</span
                >
                <span class="font-mono text-sm text-text group-hover:underline underline-offset-4"
                    >{w.title}</span
                >
                <span class={`${col} text-text-subtle ml-auto shrink-0`}
                    >{w.category ?? ""}</span
                >
            </a>
        {/each}
    </div>
    <!-- One live pane — the only iframe on the page. -->
    <div class="max-lg:hidden sticky top-0">
        <div
            class="relative aspect-[16/10] overflow-hidden border border-color bg-bg-alt"
        >
            {#key preview.slug}
                {#if preview.embed === "iframe"}
                    <iframe
                        src={preview.url}
                        title={preview.title}
                        loading="lazy"
                        sandbox="allow-scripts allow-same-origin"
                        referrerpolicy="strict-origin-when-cross-origin"
                        class="absolute inset-0 w-full h-full border-none pointer-events-none"
                        tabindex="-1"
                    ></iframe>
                {:else}
                    <div class="absolute inset-0 flex items-center justify-center">
                        <span class={label({ size: "2xs", color: "subtle", upper: true })}
                            >runs behind authentication</span
                        >
                    </div>
                {/if}
            {/key}
        </div>
        <div class={`pt-xs ${col} text-text-subtle`}>
            live — {preview.title}
        </div>
    </div>
</div>
