<script lang="ts">
    import { profile } from "$lib/data/content";
    import { heading, text, label } from "$lib/styles/typography";

    const shelves = [
        {
            label: "ALL-TIME FAVORITES",
            books: [
                {
                    title: "Thinking Fast and Slow",
                    author: "Daniel Kahneman",
                    note: "1st principle thinking",
                },
            ],
            // label: "COMPUTATION & CODE",
            // books: [
            //     {
            //         title: "Structure and Interpretation of Computer Programs",
            //         author: "Abelson & Sussman",
            //         note: "the ur-text",
            //     },
            //     {
            //         title: "The Elements of Computing Systems",
            //         author: "Nisan & Schocken",
            //         note: "NAND to Tetris",
            //     },
            //     {
            //         title: "A Philosophy of Software Design",
            //         author: "John Ousterhout",
            //         note: "complexity as enemy",
            //     },
            // ],
        },
        // {
        //     label: "DESIGN & SYSTEMS",
        //     books: [
        //         {
        //             title: "The Design of Everyday Things",
        //             author: "Don Norman",
        //             note: "affordances",
        //         },
        //         {
        //             title: "Design as Art",
        //             author: "Bruno Munari",
        //             note: "function becomes form",
        //         },
        //         {
        //             title: "Speculative Everything",
        //             author: "Dunne & Raby",
        //             note: "design as critique",
        //         },
        //     ],
        // },
        // {
        //     label: "LITERARY & THEORY",
        //     books: [
        //         {
        //             title: "Pale Fire",
        //             author: "Vladimir Nabokov",
        //             note: "the unreliable poem",
        //         },
        //         {
        //             title: "House of Leaves",
        //             author: "Mark Z. Danielewski",
        //             note: "typography as architecture",
        //         },
        //         {
        //             title: "The Poetics of Space",
        //             author: "Gaston Bachelard",
        //             note: "the intimate immensity",
        //         },
        //     ],
        // },
        // {
        //     label: "SCI-FI & FUTURES",
        //     books: [
        //         {
        //             title: "Neuromancer",
        //             author: "William Gibson",
        //             note: "the sky above the port",
        //         },
        //         {
        //             title: "Blindsight",
        //             author: "Peter Watts",
        //             note: "consciousness is a bug",
        //         },
        //         {
        //             title: "The Three-Body Problem",
        //             author: "Liu Cixin",
        //             note: "cosmic sociology",
        //         },
        //     ],
        // },
        // {
        //     label: "TECHNICAL MONOGRAPHS",
        //     books: [
        //         {
        //             title: "Real-Time Rendering",
        //             author: "Akenine-Möller et al.",
        //             note: "the graphics bible",
        //         },
        //         {
        //             title: "Physically Based Rendering",
        //             author: "Pharr, Jakob, Humphreys",
        //             note: "from theory to implementation",
        //         },
        //         {
        //             title: "GPU Gems (I-III)",
        //             author: "NVIDIA / various",
        //             note: "the shader canon",
        //         },
        //     ],
        // },
    ];
</script>

<svelte:head>
    <title>Books · {profile.name}</title>
</svelte:head>

<div class="flex flex-col gap-xl max-w-prose">
    <section>
        <div
            class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color"
        >
            <span class="text-accent text-sm">◆</span>
            <h1 class={heading({ level: "section" })}>BOOKSHELF</h1>
            <!-- <span class={label({ size: "2xs", color: "subtle" })}
                >what I read</span
            > -->
        </div>
        <!-- <p class={text({ size: 'sm', color: 'secondary' })}>A living bibliography — books that shaped how I think about computation, design, and the spaces between. Each shelf a different signal axis.</p> -->
    </section>

    <div class="flex flex-col gap-lg">
        {#each shelves as shelf}
            <div>
                <h2
                    class={`${label({ size: "xs", upper: true, color: "muted" })} mb-sm pb-2xs border-b border-color-subtle`}
                >
                    {shelf.label}
                </h2>
                <ul class="flex flex-col gap-xs">
                    {#each shelf.books as book}
                        <li class="flex items-baseline gap-sm">
                            <span
                                class={text({
                                    size: "sm",
                                    weight: "medium",
                                    color: "text",
                                })}>{book.title}</span
                            >
                            <span
                                class={label({ size: "2xs", color: "subtle" })}
                                >{book.author}</span
                            >
                            <span
                                class={`${label({ size: "2xs", color: "muted" })} hidden md:inline`}
                                >— {book.note}</span
                            >
                        </li>
                    {/each}
                </ul>
            </div>
        {/each}
    </div>
</div>
