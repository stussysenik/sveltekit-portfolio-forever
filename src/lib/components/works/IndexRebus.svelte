<script lang="ts">
    // /works index — "rebus": a tachyons-register table with a live preview
    // that FOLLOWS THE CURSOR. Hover a row and the running app floats beside
    // your pointer; click goes straight to the service (zero intermediaries —
    // minimum distance to content). One iframe alive at a time; touch/mobile
    // devices get the pure table.
    import { visibleWorks, type Work } from "$lib/data/works";

    const col = "font-mono text-2xs uppercase tracking-wide";

    let hovered = $state<Work | null>(null);
    let mx = $state(0);
    let my = $state(0);

    // Preview frame (px), cursor offset, clamped to the viewport. The embed
    // renders at a fixed logical desktop viewport and scales down uniformly,
    // so the preview shows each app's full desktop composition — the same
    // framing rule the old grid used, because it sells the work; an iframe at
    // natural 440px width would collapse to a cramped mobile layout.
    const PW = 440;
    const PH = 275; // 16:10, matches the 1280×800 logical frame exactly
    const VP = 1280;

    function move(e: MouseEvent) {
        mx = Math.min(e.clientX + 24, window.innerWidth - PW - 16);
        my = Math.min(Math.max(e.clientY - PH / 2, 16), window.innerHeight - PH - 16);
    }
</script>

<div onmouseleave={() => (hovered = null)} role="list">
    <!-- Rails: `no.` sits on the container's left rail, `materials`
         right-aligns to the right rail — the same edges the nav establishes. -->
    <div
        class={`grid grid-cols-[2rem_1fr] md:grid-cols-[2.5rem_2fr_1fr_1.5fr] gap-md items-baseline pb-xs border-b border-color ${col} text-text-muted`}
    >
        <span>no.</span>
        <span>title</span>
        <span class="max-md:hidden">category</span>
        <span class="text-right max-md:hidden">materials</span>
    </div>
    {#each visibleWorks as w, i (w.slug)}
        <a
            href={w.url}
            target="_blank"
            rel="noopener noreferrer"
            onmouseenter={() => (hovered = w)}
            onmousemove={move}
            class="group grid grid-cols-[2rem_1fr] md:grid-cols-[2.5rem_2fr_1fr_1.5fr] gap-md items-baseline py-sm border-b border-color no-underline transition-colors hover:bg-bg-alt"
        >
            <span class={`${col} text-text-muted tabular-nums`}
                >{String(i + 1).padStart(2, "0")}</span
            >
            <!-- Mobile has no room for a materials column beside the title: it
                 squeezed titles into two-line wraps and truncated the stack.
                 Below md the materials ride under the title instead.
                 The two display variants must be mutually exclusive media
                 queries — pairing a base `block` with `md:hidden` loses, as the
                 unprefixed display utility outranks the responsive one here. -->
            <span class="min-w-0">
                <span
                    class="font-mono text-sm font-500 text-text group-hover:underline underline-offset-4"
                    >{w.title}</span
                >
                <span class={`${col} max-md:block md:hidden mt-2xs text-text-muted truncate`}
                    >{w.materials?.slice(0, 3).join(" · ") ?? "—"}</span
                >
            </span>
            <span class={`${col} text-text-muted max-md:hidden`}
                >{w.category ?? "—"}</span
            >
            <span class={`${col} text-text-muted text-right truncate max-md:hidden`}
                >{w.materials?.slice(0, 3).join(" · ") ?? "—"}</span
            >
        </a>
    {/each}
</div>

<!-- The rebus: one floating live frame, cursor-adjacent, hover-only devices. -->
{#if hovered}
    <div
        class="fixed z-[1500] overflow-hidden pointer-events-none border border-color bg-bg-alt shadow-md max-md:hidden [@media(hover:none)]:hidden"
        style={`left:${mx}px;top:${my}px;width:${PW}px;height:${PH}px;`}
    >
        {#key hovered.slug}
            {#if hovered.embed === "iframe"}
                <iframe
                    src={hovered.url}
                    title={hovered.title}
                    sandbox="allow-scripts allow-same-origin"
                    referrerpolicy="strict-origin-when-cross-origin"
                    class="border-none"
                    style={`width:${VP}px;height:${Math.round((VP * 10) / 16)}px;transform:scale(${PW / VP});transform-origin:top left;`}
                    tabindex="-1"
                ></iframe>
            {:else}
                <div class="w-full h-full flex items-center justify-center">
                    <span class={`${col} text-text-subtle`}>runs behind authentication</span>
                </div>
            {/if}
        {/key}
    </div>
{/if}
