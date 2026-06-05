<script lang="ts">
    import { profile } from "$lib/data/content";
    import { heading, text, label } from "$lib/styles/typography";

    const films = [
        {
            title: "Eternal Sunshine of the Spotless Mind",
            director: "Andrei Tarkovsky",
            year: 1979,
            poster: "https://www.google.com/url?sa=t&source=web&rct=j&url=https%3A%2F%2Fen.wikipedia.org%2Fwiki%2FEternal_Sunshine_of_the_Spotless_Mind&ved=0CBYQjRxqFwoTCPCJg5uB6pQDFQAAAAAdAAAAABAG&opi=89978449",
            color: "#3a5a2c",
            url: "https://letterboxd.com/film/stalker/",
        },
        // {
        //     title: "Mirror",
        //     director: "Andrei Tarkovsky",
        //     year: 1975,
        //     poster: "https://image.tmdb.org/t/p/w500/lNgp5D4jMxCbGg0RkH1qZmQKSH6.jpg",
        //     color: "#4a3728",
        //     url: "https://letterboxd.com/film/mirror/",
        // },
        // {
        //     title: "Chungking Express",
        //     director: "Wong Kar-wai",
        //     year: 1994,
        //     poster: "https://image.tmdb.org/t/p/w500/43zH3sYhFhFpcfcGR5VwdMvxQBu.jpg",
        //     color: "#2d4a3e",
        //     url: "https://letterboxd.com/film/chungking-express/",
        // },
        // {
        //     title: "In the Mood for Love",
        //     director: "Wong Kar-wai",
        //     year: 2000,
        //     poster: "https://image.tmdb.org/t/p/w500/iT0Px2jABFpxDv5RW9sUvN6O3Rv.jpg",
        //     color: "#7a1a1a",
        //     url: "https://letterboxd.com/film/in-the-mood-for-love/",
        // },
        // {
        //     title: "Mulholland Drive",
        //     director: "David Lynch",
        //     year: 2001,
        //     poster: "https://image.tmdb.org/t/p/w500/tCxQbIavZf152Sbnq2sPGkNn9ci.jpg",
        //     color: "#1a1a3a",
        //     url: "https://letterboxd.com/film/mulholland-drive/",
        // },
        // {
        //     title: "Twin Peaks: FWWM",
        //     director: "David Lynch",
        //     year: 1992,
        //     poster: "https://image.tmdb.org/t/p/w500/o8ldXEOGkW3fKj4F1kQNQF2hN5L.jpg",
        //     color: "#2a1a1a",
        //     url: "https://letterboxd.com/film/twin-peaks-fire-walk-with-me/",
        // },
        // {
        //     title: "Paprika",
        //     director: "Satoshi Kon",
        //     year: 2006,
        //     poster: "https://image.tmdb.org/t/p/w500/1ukWhPECP3YPONLbHNhCsk7V5Lf.jpg",
        //     color: "#1a3a2a",
        //     url: "https://letterboxd.com/film/paprika/",
        // },
        // {
        //     title: "Perfect Blue",
        //     director: "Satoshi Kon",
        //     year: 1997,
        //     poster: "https://image.tmdb.org/t/p/w500/6WTiU61X0fNwXbTjX7ghbM21YD4.jpg",
        //     color: "#1a2a3a",
        //     url: "https://letterboxd.com/film/perfect-blue/",
        // },
        // {
        //     title: "Satantango",
        //     director: "Bela Tarr",
        //     year: 1994,
        //     poster: "https://image.tmdb.org/t/p/w500/rv1f8JAqIExIlL0Y4BQb9PWSLH4.jpg",
        //     color: "#1a1a1a",
        //     url: "https://letterboxd.com/film/satantango/",
        // },
        // {
        //     title: "Werckmeister Harm.",
        //     director: "Bela Tarr",
        //     year: 2000,
        //     poster: "https://image.tmdb.org/t/p/w500/qXkVmqLqnB58iNFsKY0Oo2UEUcH.jpg",
        //     color: "#2a2a2a",
        //     url: "https://letterboxd.com/film/werckmeister-harmonies/",
        // },
        // {
        //     title: "Primer",
        //     director: "Shane Carruth",
        //     year: 2004,
        //     poster: "https://s3-us-west-1.amazonaws.com/tachyonsio/img/primer.jpg",
        //     color: "#1a2a1a",
        //     url: "https://letterboxd.com/film/primer/",
        // },
        // {
        //     title: "Ex Machina",
        //     director: "Alex Garland",
        //     year: 2014,
        //     poster: "https://s3-us-west-1.amazonaws.com/tachyonsio/img/ex-machina.png",
        //     color: "#1a2a3a",
        //     url: "https://letterboxd.com/film/ex-machina/",
        // },
        // {
        //     title: "Moon",
        //     director: "Duncan Jones",
        //     year: 2009,
        //     poster: "https://s3-us-west-1.amazonaws.com/tachyonsio/img/moon.jpg",
        //     color: "#2a3a4a",
        //     url: "https://letterboxd.com/film/moon/",
        // },
        // {
        //     title: "Children of Men",
        //     director: "Alfonso Cuaron",
        //     year: 2006,
        //     poster: "https://s3-us-west-1.amazonaws.com/tachyonsio/img/children.jpg",
        //     color: "#3a3a2a",
        //     url: "https://letterboxd.com/film/children-of-men/",
        // },
        // {
        //     title: "Sunshine",
        //     director: "Danny Boyle",
        //     year: 2007,
        //     poster: "https://s3-us-west-1.amazonaws.com/tachyonsio/img/sunshine.jpg",
        //     color: "#4a3a1a",
        //     url: "https://letterboxd.com/film/sunshine-2007/",
        // },
        // {
        //     title: "Drive",
        //     director: "Nicolas Winding Refn",
        //     year: 2011,
        //     poster: "https://s3-us-west-1.amazonaws.com/tachyonsio/img/neon-drive.jpg",
        //     color: "#3a1a2a",
        //     url: "https://letterboxd.com/film/drive-2011/",
        // },
        // {
        //     title: "The Departed",
        //     director: "Martin Scorsese",
        //     year: 2006,
        //     poster: "https://s3-us-west-1.amazonaws.com/tachyonsio/img/departed.jpg",
        //     color: "#1a1a2a",
        //     url: "https://letterboxd.com/film/the-departed/",
        // },
        // {
        //     title: "Interstellar",
        //     director: "Christopher Nolan",
        //     year: 2014,
        //     poster: "https://s3-us-west-1.amazonaws.com/tachyonsio/img/interstellar.jpg",
        //     color: "#1a2a4a",
        //     url: "https://letterboxd.com/film/interstellar/",
        // },
        // {
        //     title: "Jurassic Park",
        //     director: "Steven Spielberg",
        //     year: 1993,
        //     poster: "https://s3-us-west-1.amazonaws.com/tachyonsio/img/jurassicpark.jpg",
        //     color: "#2a1a1a",
        //     url: "https://letterboxd.com/film/jurassic-park/",
        // },
        // {
        //     title: "Mad Max: Fury Road",
        //     director: "George Miller",
        //     year: 2015,
        //     poster: "https://s3-us-west-1.amazonaws.com/tachyonsio/img/mad-max-2.png",
        //     color: "#4a2a1a",
        //     url: "https://letterboxd.com/film/mad-max-fury-road/",
        // },
    ];

    const books = [
        { title: "Pale Fire", author: "Vladimir Nabokov", color: "#1a2a3a" },
        {
            title: "House of Leaves",
            author: "Mark Z. Danielewski",
            color: "#2a1a2a",
        },
        { title: "Neuromancer", author: "William Gibson", color: "#1a3a2a" },
        { title: "Design as Art", author: "Bruno Munari", color: "#3a3a1a" },
        {
            title: "The Poetics of Space",
            author: "Gaston Bachelard",
            color: "#2a2a3a",
        },
        {
            title: "Grid Systems",
            author: "Josef Muller-Brockmann",
            color: "#1a1a1a",
        },
        {
            title: "Understanding Media",
            author: "Marshall McLuhan",
            color: "#3a2a1a",
        },
        { title: "Software for People", author: "Paul Ford", color: "#2a3a1a" },
    ];

    const music = [
        {
            title: "Selected Ambient Works",
            artist: "Aphex Twin",
            color: "#1a3a4a",
        },
        // { title: "Again", artist: "Oneohtrix Point Never", color: "#3a1a2a" },
        // { title: "Kid A / Amnesiac", artist: "Radiohead", color: "#2a2a2a" },
        // { title: "Singularity", artist: "Jon Hopkins", color: "#1a2a2a" },
        // {
        //     title: "Music Has the Right...",
        //     artist: "Boards of Canada",
        //     color: "#3a2a2a",
        // },
        // { title: "Endtroducing.....", artist: "DJ Shadow", color: "#2a1a3a" },
        // { title: "Immunity", artist: "Jon Hopkins", color: "#1a1a3a" },
        // { title: "Amber", artist: "Autechre", color: "#3a3a2a" },
    ];

    const tools = [
        { name: "Three.js / R3F", desc: "3D on the web", color: "#1a3a2a" },
        {
            name: "Unreal Engine 5",
            desc: "realtime rendering",
            color: "#2a2a4a",
        },
        // { name: "Blender", desc: "modeling & animation", color: "#4a2a1a" },
        // { name: "Ableton Live", desc: "production", color: "#3a1a2a" },
        // { name: "DaVinci Resolve", desc: "color & edit", color: "#1a2a3a" },
        // { name: "SvelteKit", desc: "the framework", color: "#3a2a1a" },
        // { name: "Rust / WebGPU", desc: "native compute", color: "#2a3a1a" },
        // { name: "Neovim", desc: "editor", color: "#1a2a2a" },
        // { name: "Figma", desc: "interface design", color: "#2a1a1a" },
    ];

    function handlePosterError(e: Event) {
        const img = e.target as HTMLImageElement;
        img.style.display = "none";
        const fallback = img.nextElementSibling as HTMLElement;
        if (fallback) fallback.style.display = "flex";
    }
</script>

<svelte:head>
    <title>Likes · {profile.name}</title>
</svelte:head>

<article class="likes-container">
    <header class="likes-header">
        <div
            class="flex items-baseline gap-sm mb-xs pb-sm border-b border-color"
        >
            <!-- <span class="text-accent text-sm leading-none">&#9670;</span> -->
            <h1 class={heading({ level: "page" })}>Things I Like</h1>
            <!-- <span class={label({ size: "xs", color: "subtle" })}>[curated]</span
            > -->
        </div>
        <p class={text({ size: "sm", color: "muted", leading: "relaxed" })}>
            Things I appreciate just like the /friendly-reminder 💙
        </p>
    </header>

    <!-- FILMS — Movie Poster Grid -->
    <!-- <section class="likes-section">
		<h2 class="likes-section-title">FILMS / DIRECTORS</h2>
		<div class="poster-grid">
			{#each films as film}
				<a href={film.url} target="_blank" rel="noopener noreferrer" class="poster-link" title={`${film.title} (${film.year}) — ${film.director}`}>
					<div class="poster-card grow">
						<div class="poster-img-wrap">
							<img
								src={film.poster}
								alt={`${film.title} poster`}
								loading="lazy"
								class="poster-img"
								onerror={handlePosterError}
							/>
							<div class="poster-fallback" style="background:{film.color};display:none;">
								<span class="poster-fallback-text">{film.title.charAt(0)}</span>
							</div>
						</div>
						<div class="poster-info">
							<span class="poster-title">{film.title}</span>
							<span class="poster-meta">{film.director}, {film.year}</span>
						</div>
					</div>
				</a>
			{/each}
		</div>
	</section>

	<!-- BOOKS -->
    <!-- <section class="likes-section">
        <h2 class="likes-section-title">BOOKS / READS</h2>
        <div class="media-list">
            {#each books as book}
                <div class="media-row">
                    <div class="media-thumb" style="background:{book.color}">
                        <span class="media-thumb-letter"
                            >{book.title.charAt(0)}</span
                        >
                    </div>
                    <div class="media-info">
                        <span class="media-name">{book.title}</span>
                        <span class="media-sub">{book.author}</span>
                    </div>
                </div>
            {/each}
        </div>
    </section> -->

    <!-- MUSIC -->
    <!-- <section class="likes-section">
        <h2 class="likes-section-title">MUSIC / SOUND</h2>
        <div class="media-list">
            {#each music as album}
                <div class="media-row">
                    <div
                        class="media-thumb media-thumb-square"
                        style="background:{album.color}"
                    >
                        <span class="media-thumb-letter"
                            >{album.title.charAt(0)}</span
                        >
                    </div>
                    <div class="media-info">
                        <span class="media-name">{album.title}</span>
                        <span class="media-sub">{album.artist}</span>
                    </div>
                </div>
            {/each}
        </div>
    </section> -->

    <!-- TOOLS -->
    <!-- <section class="likes-section">
        <h2 class="likes-section-title">TOOLS / SOFTWARE</h2>
        <div class="media-list">
            {#each tools as tool}
                <div class="media-row">
                    <div
                        class="media-thumb media-thumb-square"
                        style="background:{tool.color}"
                    >
                        <span class="media-thumb-letter"
                            >{tool.name.charAt(0)}</span
                        >
                    </div>
                    <div class="media-info">
                        <span class="media-name">{tool.name}</span>
                        <span class="media-sub">{tool.desc}</span>
                    </div>
                </div>
            {/each}
        </div>
    </section> -->

    <!-- IDEAS -->
    <!-- <section class="likes-section likes-section-last">
        <h2 class="likes-section-title">IDEAS / CONCEPTS</h2>
        <ul class="likes-list">
            <li class="likes-item">
                Cybernetic serendipity — the happy accident
            </li>
            <li class="likes-item">
                Procedural generation as aesthetic practice — code as brush
            </li>
            <li class="likes-item">
                Liminal spaces in digital and physical — threshold zones
            </li>
            <li class="likes-item">
                The aesthetics of imperfection — wabi-sabi
            </li>
            <li class="likes-item">
                Slow technology / calm computing — against urgency
            </li>
            <li class="likes-item">
                Creative coding as a form of sketching — thinking through making
            </li>
        </ul>
    </section> -->
</article>

<style>
    .likes-container {
        max-width: 72rem;
        display: flex;
        flex-direction: column;
        gap: var(--space-2xl);
    }

    .likes-header {
        margin-bottom: var(--space-lg);
    }
    .likes-header p {
        max-width: 45ch;
    }

    .likes-section {
        padding-bottom: var(--space-xl);
        border-bottom: 1px solid var(--border-color-subtle);
    }
    .likes-section-last {
        border-bottom: none;
        padding-bottom: 0;
    }

    .likes-section-title {
        font-family: var(--font-mono);
        font-size: var(--font-size-2xs);
        font-weight: 500;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--color-text-muted);
        margin-bottom: var(--space-lg);
    }

    /* ---- POSTER GRID ---- */
    .poster-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: var(--space-lg);
    }
    @media (min-width: 40em) {
        .poster-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: var(--space-xl);
        }
    }
    @media (min-width: 56em) {
        .poster-grid {
            grid-template-columns: repeat(4, 1fr);
        }
    }
    @media (min-width: 72em) {
        .poster-grid {
            grid-template-columns: repeat(5, 1fr);
        }
    }

    .poster-link {
        text-decoration: none;
        color: inherit;
        display: block;
        overflow: hidden;
        border-radius: 4px;
    }

    .poster-card {
        display: flex;
        flex-direction: column;
        gap: var(--space-sm);
    }

    .poster-img-wrap {
        position: relative;
        width: 100%;
        padding-bottom: 150%;
        overflow: hidden;
        border-radius: 4px;
        background: var(--color-bg-alt);
    }

    .poster-img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .poster-fallback {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    .poster-fallback-text {
        font-family: var(--font-mono);
        font-size: var(--font-size-3xl);
        font-weight: 300;
        color: rgba(255, 255, 255, 0.25);
        user-select: none;
    }

    .poster-info {
        display: flex;
        flex-direction: column;
        gap: 2px;
        padding: 0 2px;
    }
    .poster-title {
        font-size: var(--font-size-xs);
        font-weight: 500;
        color: var(--color-text);
        line-height: 1.3;
    }
    .poster-meta {
        font-size: var(--font-size-2xs);
        color: var(--color-text-subtle);
        font-family: var(--font-mono);
    }

    /* ---- GROW hover ---- */
    .grow {
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        backface-visibility: hidden;
        transform: translateZ(0);
    }
    .grow:hover {
        transform: scale(1.03);
    }
    .grow:active {
        transform: scale(0.98);
    }
    .grow:hover .poster-img {
        transform: scale(1.08);
    }

    /* ---- MEDIA LIST ---- */
    .media-list {
        display: flex;
        flex-direction: column;
        gap: 0;
    }

    .media-row {
        display: flex;
        align-items: center;
        gap: var(--space-md);
        padding: var(--space-sm) 0;
        border-bottom: 1px solid var(--border-color-subtle);
        transition: background 0.15s ease;
    }
    .media-row:last-child {
        border-bottom: none;
    }
    .media-row:hover {
        background: var(--color-bg-alt);
        margin: 0 calc(-1 * var(--space-sm));
        padding-left: var(--space-sm);
        padding-right: var(--space-sm);
        border-radius: 4px;
        border-bottom-color: transparent;
    }

    .media-thumb {
        width: 3rem;
        height: 4.5rem;
        flex-shrink: 0;
        border-radius: 3px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 0.2s ease;
    }
    .media-thumb-square {
        width: 3rem;
        height: 3rem;
    }
    .media-row:hover .media-thumb {
        transform: scale(1.05);
    }

    .media-thumb-letter {
        font-family: var(--font-mono);
        font-size: var(--font-size-lg);
        font-weight: 300;
        color: rgba(255, 255, 255, 0.3);
        user-select: none;
    }

    .media-info {
        display: flex;
        flex-direction: column;
        gap: 1px;
        min-width: 0;
    }
    .media-name {
        font-size: var(--font-size-sm);
        font-weight: 500;
        color: var(--color-text);
        line-height: 1.3;
    }
    .media-sub {
        font-size: var(--font-size-2xs);
        color: var(--color-text-subtle);
        font-family: var(--font-mono);
    }

    /* ---- IDEAS LIST ---- */
    .likes-list {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: var(--space-sm);
    }
    .likes-item {
        font-size: var(--font-size-sm);
        color: var(--color-text-secondary);
        padding-left: var(--space-lg);
        position: relative;
        line-height: 1.5;
    }
    .likes-item::before {
        content: "—";
        position: absolute;
        left: 0;
        color: var(--color-text-subtle);
        opacity: 0.35;
    }
</style>
