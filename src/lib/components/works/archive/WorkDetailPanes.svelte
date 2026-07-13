<script lang="ts">
    // The /works detail UI: live interactive site (left) + authored layer
    // (right). Every work renders the same four blocks — statement, research,
    // materials, impact — so a reviewer always finds each answer in the same
    // place. Layout-agnostic — fills its container; the parent sizes it.
    import type { Work } from "$lib/data/works";
    import { heading, text, label } from "$lib/styles/typography";

    interface Props {
        work: Work;
        /** Stack the panes vertically (site over statement) instead of side by side. */
        stacked?: boolean;
    }
    let { work, stacked = false }: Props = $props();

    const prettyUrl = (u: string) => u.replace(/^https?:\/\//, "").replace(/\/$/, "");
</script>

<div class={`grid gap-lg h-full ${stacked ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-[1.7fr_1fr]"}`}>
    <!-- Live, interactive site -->
    <div class="relative rounded-md overflow-hidden border border-color bg-bg-alt min-h-[15rem] h-full">
        {#if work.embed === "iframe"}
            <!-- Skeleton sits behind so a CSP-blocked frame isn't a void. -->
            <div class="absolute inset-0 flex items-center justify-center">
                <span class={label({ size: "2xs", color: "subtle", upper: true })}>loading live demo…</span>
            </div>
            <iframe
                src={work.url}
                title={work.title}
                loading="lazy"
                allow={work.allow}
                referrerpolicy="strict-origin-when-cross-origin"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                class="absolute inset-0 w-full h-full border-none bg-bg-alt"
            ></iframe>
        {:else}
            <div class="absolute inset-0 flex flex-col items-center justify-center gap-md pa4 text-center">
                <span class={label({ size: "2xs", color: "subtle", upper: true })}>Runs behind authentication</span>
                <a
                    href={work.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-xs font-mono text-sm font-500 px-md py-sm rounded-md bg-accent text-bg hover:bg-accent-hover transition-colors no-underline"
                >Launch {work.title.split(":")[0]} ↗</a>
                <span class={`${text({ size: "xs", color: "muted" })} measure-narrow`}>Opens the live app in a new tab.</span>
            </div>
        {/if}
    </div>

    <!-- Authored layer -->
    <div class="flex flex-col gap-lg lg:overflow-y-auto pr-xs">
        <div class="flex flex-col gap-xs">
            <h2 class={heading({ level: "page" })}>{work.title}</h2>
            <div class="flex items-center gap-sm flex-wrap">
                {#if work.category}
                    <span class={`${label({ size: "2xs", color: "subtle" })} lowercase`}>{work.category}</span>
                    <span class="text-text-subtle text-2xs">·</span>
                {/if}
                <a
                    href={work.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-xs font-mono text-2xs text-text-subtle hover:text-accent transition-colors no-underline"
                >{prettyUrl(work.url)} ↗</a>
            </div>
        </div>

        <section class="flex flex-col gap-sm">
            <h3 class={label({ size: "2xs", color: "accent", upper: true })}>Statement</h3>
            <p class={`${text({ size: "sm", color: "secondary", leading: "relaxed" })} measure-wide`}>{work.statement}</p>
        </section>

        {#if work.research}
            <section class="flex flex-col gap-sm">
                <h3 class={label({ size: "2xs", color: "accent", upper: true })}>Research</h3>
                <p class={`${text({ size: "sm", color: "secondary", leading: "relaxed" })} measure-wide`}>{work.research}</p>
            </section>
        {/if}

        {#if work.materials?.length}
            <section class="flex flex-col gap-sm">
                <h3 class={label({ size: "2xs", color: "accent", upper: true })}>Materials</h3>
                <!-- Editorial register: quiet mono text, not pills. -->
                <p class="font-mono text-2xs uppercase tracking-wide text-text-muted">
                    {work.materials.join("  ·  ")}
                </p>
            </section>
        {/if}

        <section class="flex flex-col gap-sm">
            <h3 class={label({ size: "2xs", color: "accent", upper: true })}>Impact</h3>
            {#if work.impact}
                <p class={`${text({ size: "sm", color: "secondary", leading: "relaxed" })} measure-wide`}>{work.impact}</p>
            {:else}
                <!-- Unauthored slot — visible placeholder, never invented copy. -->
                <p class={`${text({ size: "sm", color: "muted", leading: "relaxed" })} measure-wide italic opacity-60`}>
                    [ impact — one concrete line of outcome, yours to write ]
                </p>
            {/if}
        </section>

        {#if work.media?.length}
            <section class="flex flex-col gap-sm">
                <h3 class={label({ size: "2xs", color: "accent", upper: true })}>Media</h3>
                <div class="grid grid-cols-2 gap-sm">
                    {#each work.media as md (md.src)}
                        <figure class="flex flex-col gap-2xs m-0">
                            {#if md.type === "video"}
                                <video src={md.src} poster={md.poster} controls playsinline class="w-full rounded-sm border border-subtle">
                                    <track kind="captions" />
                                </video>
                            {:else}
                                <img src={md.src} alt={md.caption ?? work.title} loading="lazy" class="w-full rounded-sm border border-subtle" />
                            {/if}
                            {#if md.caption}
                                <figcaption class={label({ size: "2xs", color: "subtle" })}>{md.caption}</figcaption>
                            {/if}
                        </figure>
                    {/each}
                </div>
            </section>
        {/if}
    </div>
</div>
