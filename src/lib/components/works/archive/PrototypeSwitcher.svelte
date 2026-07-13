<script lang="ts">
    // PROTOTYPE — throwaway variant switcher for the /works index exploration.
    // Dev-only (never ships): flips ?v= between index variants. Delete along
    // with the losing variants once a direction wins.
    import { goto } from "$app/navigation";

    interface Props {
        variants: { key: string; name: string }[];
        current: string;
    }
    let { variants, current }: Props = $props();

    const idx = $derived(
        Math.max(0, variants.findIndex((v) => v.key === current)),
    );

    function cycle(dir: 1 | -1) {
        const n = variants.length;
        const next = variants[(idx + dir + n) % n];
        goto(`/works?v=${next.key}`, {
            replaceState: true,
            noScroll: true,
            keepFocus: true,
        });
    }
</script>

<div
    class="fixed bottom-4 left-1/2 -translate-x-1/2 z-[3000] flex items-center gap-md px-md py-sm rounded-full bg-black text-white font-mono text-2xs shadow-lg"
>
    <button type="button" onclick={() => cycle(-1)} aria-label="Previous variant"
        >←</button
    >
    <span class="uppercase tracking-wide"
        >{current} — {variants[idx]?.name}</span
    >
    <button type="button" onclick={() => cycle(1)} aria-label="Next variant"
        >→</button
    >
</div>
