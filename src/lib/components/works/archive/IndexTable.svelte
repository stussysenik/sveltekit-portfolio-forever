<script lang="ts">
    // PROTOTYPE VARIANT A — "table": a tachyons-table-of-styles register.
    // The index is pure typography: numbered rows, mono uppercase columns,
    // hairline rules, zero iframes. Click a row → the spread at /works/[slug].
    import { visibleWorks } from "$lib/data/works";
    import { label } from "$lib/styles/typography";

    const col = "font-mono text-2xs uppercase tracking-wide";
</script>

<div>
    <!-- Header row. Rails: `no.` sits on the container's left rail, `materials`
         right-aligns to the right rail — the same edges the nav establishes. -->
    <div
        class={`grid grid-cols-[2rem_1fr_auto] md:grid-cols-[2.5rem_2fr_1fr_1.5fr] gap-md items-baseline pb-xs border-b border-color ${col} text-text-subtle`}
    >
        <span>no.</span>
        <span>title</span>
        <span class="max-md:hidden">category</span>
        <span class="text-right">materials</span>
    </div>
    {#each visibleWorks as w, i (w.slug)}
        <a
            href={`/works/${w.slug}`}
            class="group grid grid-cols-[2rem_1fr_auto] md:grid-cols-[2.5rem_2fr_1fr_1.5fr] gap-md items-baseline py-sm border-b border-color no-underline transition-colors hover:bg-bg-alt"
        >
            <span class={`${col} text-text-subtle tabular-nums`}
                >{String(i + 1).padStart(2, "0")}</span
            >
            <span
                class="font-mono text-sm text-text group-hover:underline underline-offset-4"
                >{w.title}</span
            >
            <span class={`${col} text-text-muted max-md:hidden`}
                >{w.category ?? "—"}</span
            >
            <span class={`${col} text-text-subtle text-right truncate`}
                >{w.materials?.slice(0, 3).join(" · ") ?? "—"}</span
            >
        </a>
    {/each}
    <div class={`pt-sm ${label({ size: "2xs", color: "subtle" })}`}>
        {String(visibleWorks.length).padStart(2, "0")} works · live inside
    </div>
</div>
