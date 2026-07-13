<script lang="ts">
    // /works — a one-pager index of live software. Tachyons/Cargo editorial
    // register: a typographic table aligned to the nav's rails, a live preview
    // that follows the cursor, and rows that link straight to each running
    // service. The master/detail spread (statement · research · materials ·
    // impact) is ARCHIVED, not deleted — see $lib/components/works/archive/.
    import IndexRebus from "$lib/components/works/IndexRebus.svelte";
    import { profile } from "$lib/data/content";
    import { heading } from "$lib/styles/typography";
</script>

<svelte:head>
    <title>Works | {profile.name}</title>
    <meta
        name="description"
        content="Live project showcases by {profile.name}"
    />
</svelte:head>

<section class="mb-section-gap">
    <div class="flex items-baseline gap-sm mb-xl pb-sm border-b border-color">
        <span class="text-accent text-sm">◆</span>
        <h1 class={heading({ level: "section" })}>WORKS</h1>
    </div>
    <IndexRebus />
</section>
