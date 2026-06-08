<script lang="ts">
    import { profile } from "$lib/data/content";
    import { heading, text, label } from "$lib/styles/typography";

    interface Project {
        title: string;
        url: string;
        category?: string;
        preview?: string;
    }

    const projects: Project[] = [
        {
            title: "clean typewriter",
            url: "https://clean-writer.vercel.app",
            category: "tool",
        },
        {
            title: "iPod emulator",
            url: "https://ipod-music.vercel.app",
            category: "tool",
        },
        {
            title: "AR dance game filter",
            url: "https://bboy-filter.vercel.app",
            category: "AR/XR",
        },
        {
            title: "FYOA: Find your own answer",
            url: "https://perplexica.stussysenik.com",
            category: "music",
            // GitHub-auth-gated + sends X-Frame-Options: DENY, so it can't be
            // iframed — use a static preview screenshot like the other gated apps.
            preview: "/previews/perplexica.png",
        },
        {
            title: "Spinning wheel AR filter",
            url: "https://spinning-wheel-filter.vercel.app",
            category: "AR/XR",
        },
        {
            title: "BYOA: Build your own algorithm",
            // /guest drops visitors into a read-only, media-rich demo and sends
            // CSP frame-ancestors allowing this portfolio to embed it live
            // (no login wall, no X-Frame-Options block) — so it uses the iframe
            // branch below instead of a static screenshot.
            url: "https://curate-your-own-network.stussysenik.com/guest",
            category: "personal software",
        },
        {
            title: "DVD corner classic",
            url: "https://dvd-video-animation.vercel.app",
            category: "art",
        },
        {
            title: "Untangle your problem",
            url: "https://uyr-problem.vercel.app",
            category: "tool",
        },
        {
            title: "checklisting..",
            url: "https://infinite-checklist.vercel.app",
            category: "tool",
        },
        {
            title: "PH-213 physics course visualizations",
            url: "https://ph213.vercel.app",
            category: "science",
        },
        {
            title: "creative block flashcard",
            url: "https://creative-block.vercel.app",
            category: "art",
        },
        {
            title: "@WAVELENGTH RADIO",
            url: "https://wavelength-radio.vercel.app",
            category: "music DJ",
        },
    ];

    let loaded: Record<number, boolean> = $state({});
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
        <!-- <span class={`${label({ size: "2xs", color: "subtle" })} ml-auto`}
            >live embeds · {projects.length} projects</span
        > -->
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-xl">
        {#each projects as project, i}
            <div class="flex flex-col gap-sm">
                <div
                    class="relative aspect-[16/10] rounded-md overflow-hidden border border-color bg-surface shadow-sm transition-shadow hover:shadow-md"
                >
                    {#if project.preview}
                        <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="absolute inset-0 block"
                        >
                            <img
                                src={project.preview}
                                alt={project.title}
                                class="w-full h-full object-cover object-top"
                                onload={() => (loaded[i] = true)}
                            />
                        </a>
                    {:else}
                        <iframe
                            src={project.url}
                            title={project.title}
                            loading="lazy"
                            sandbox="allow-scripts allow-same-origin"
                            class="absolute inset-0 w-full h-full border-none pointer-events-none"
                            onload={() => (loaded[i] = true)}
                            tabindex="-1"
                        ></iframe>
                        <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="absolute inset-0 flex items-center justify-center bg-transparent no-underline z-2 transition-colors hover:bg-black/15"
                        >
                            <span
                                class="font-mono text-sm font-medium text-white bg-black/70 px-lg py-sm rounded-sm opacity-0 translate-y-1 transition-all hover:opacity-100 hover:translate-y-0"
                                >Visit →</span
                            >
                        </a>
                    {/if}
                    {#if !loaded[i]}
                        <div class="absolute inset-0 bg-bg-alt z-1">
                            <div
                                class="absolute inset-0 bg-gradient-to-r from-transparent via-surface to-transparent bg-[length:200%_100%] animate-shimmer"
                            ></div>
                        </div>
                    {/if}
                </div>
                <div class="flex items-baseline justify-between gap-sm px-xs">
                    <span
                        class={text({
                            size: "sm",
                            weight: "medium",
                            color: "text",
                        })}>{project.title}</span
                    >
                    {#if project.category}
                        <span
                            class={`${label({ size: "2xs", color: "subtle" })} lowercase`}
                            >{project.category}</span
                        >
                    {/if}
                </div>
            </div>
        {/each}
    </div>
</section>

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
