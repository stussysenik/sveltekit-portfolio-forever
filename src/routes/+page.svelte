<script lang="ts">
	import { sortedWorks, profile, formatDate, getHighlight } from '$lib/data/content';
	import { cvData } from '$lib/data/cv';
	import AsciiDonut from '$lib/components/AsciiDonut.svelte';
	import ProcessCycle from '$lib/components/ProcessCycle.svelte';
	import { heading, text, label } from '$lib/styles/typography';

	// Compact previews for sections whose full data lives in their own routes.
	const photoSeries = ['STREET PHOTOGRAPHY', 'Magazine Studies'];
	const bookPick = { title: 'Thinking Fast and Slow', author: 'Daniel Kahneman', note: '1st principle thinking' };
	const likePick = { title: 'Eternal Sunshine of the Spotless Mind', meta: 'film' };
	const nowTeaser = 'Currently rebuilding this portfolio.';
</script>

<svelte:head>
	<title>Stüssy Senik</title>
	<meta name="description" content={profile.shortBio} />
</svelte:head>

<div class="hero-row">
	<div class="hero-text">
		<div class="flex flex-col gap-sm">
			<h1 class={heading({ level: 'hero' })}>{profile.name}</h1>
			<p class={text({ size: 'lg', weight: 'normal', family: 'mono', leading: 'snug', color: 'secondary' })}>{profile.taglines[0]?.text}</p>
		</div>
		<div class="flex items-center gap-md pt-xs">
			<span class={label({ size: 'sm', color: 'subtle' })}>{profile.location}</span>
		</div>
	</div>
	<div class="hero-donut">
		<div class="absolute w-4/5 h-4/5 rounded-full opacity-15 -z-1" style="background:radial-gradient(circle, var(--color-accent-subtle), transparent)"></div>
		<AsciiDonut />
	</div>
</div>

{#snippet sectionHead(href: string, title: string, count?: number)}
	<div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color" style="scroll-margin-top:var(--space-2xl)">
		<span class="text-accent text-sm">&#9670;</span>
		<a {href} class="font-mono text-base font-600 tracking-wide text-text no-underline hover:text-accent">{title}</a>
		{#if count !== undefined}<span class="font-mono text-2xs text-subtle">[{count}]</span>{/if}
		<a {href} class="ml-auto font-mono text-sm text-subtle no-underline hover:text-accent transition-transform hover:translate-x-1" aria-label={`open ${title}`}>→</a>
	</div>
{/snippet}

<div class="flex flex-col">
	<!-- WORKS -->
	<section id="works" class="mb-section-gap scroll-mt-xl">
		{@render sectionHead('/works', 'WORKS', sortedWorks.length)}
		<ul class="flex flex-col gap-sm">
			{#each sortedWorks as entry}
				<li class="works-row" data-highlight={getHighlight(entry)}>
					<span class={`${label({ size: 'xs', color: 'subtle' })} works-date`}>{formatDate(entry)}</span>
					<span class={`${text({ size: 'sm', weight: 'medium', color: 'text' })} works-title`}>{entry.title}</span>
					{#if entry.links && entry.links.length > 0}
						<span class="works-links">
							{#each entry.links as link}
								<a href={link.url} class={`${label({ size: 'xs', color: 'accent' })} works-link`}>{link.label}</a>
							{/each}
						</span>
					{/if}
				</li>
			{/each}
		</ul>
	</section>

	<!-- PROCESS -->
	<section id="process" class="mb-section-gap scroll-mt-xl">
		{@render sectionHead('/process', 'PROCESS')}
		<p class={`${text({ size: 'sm', family: 'mono', color: 'muted' })} mb-md`}>REMIX, RE-THINK RE:IMAGINE</p>
		<ProcessCycle compact />
	</section>

	<!-- LIKES (parent) — photos + books nest underneath -->
	<section id="likes" class="mb-section-gap scroll-mt-xl">
		{@render sectionHead('/likes', 'LIKES')}
		<div class="flex items-baseline gap-sm flex-wrap">
			<span class={text({ size: 'sm', weight: 'medium', color: 'text' })}>{likePick.title}</span>
			<span class={`${label({ size: '2xs', color: 'subtle' })} lowercase`}>{likePick.meta}</span>
		</div>

		<!-- photos + books nested under likes — each gets a quiet, instant hover
		     tint (GPU-composited opacity on a pseudo-element, no JS, no layout). -->
		<div class="likes-nest flex flex-col gap-xl mt-xl pl-md border-l border-border">
			<!-- PHOTOS -->
			<div id="photos" class="likes-nest__item scroll-mt-xl">
				{@render sectionHead('/photography', 'PHOTOS')}
				<ul class="flex flex-wrap gap-sm">
					{#each photoSeries as s}
						<li class="font-mono text-xs text-muted border border-border rounded-sm px-sm py-2xs">{s}</li>
					{/each}
				</ul>
			</div>

			<!-- BOOKS -->
			<div id="books" class="likes-nest__item scroll-mt-xl">
				{@render sectionHead('/books', 'BOOKS')}
				<div class="flex items-baseline gap-sm flex-wrap">
					<span class={text({ size: 'sm', weight: 'medium', color: 'text' })}>{bookPick.title}</span>
					<span class={label({ size: 'xs', color: 'subtle' })}>{bookPick.author}</span>
					<span class={`${label({ size: '2xs', color: 'subtle' })} lowercase`}>{bookPick.note}</span>
				</div>
			</div>
		</div>
	</section>

	<!-- NOW -->
	<section id="now" class="mb-section-gap scroll-mt-xl">
		{@render sectionHead('/now', 'NOW')}
		<p class={text({ size: 'sm', family: 'mono', color: 'muted' })}>{nowTeaser}</p>
	</section>

	<!-- CV -->
	<section id="cv" class="mb-section-gap scroll-mt-xl">
		{@render sectionHead('/cv', 'CV')}
		<div class="flex flex-col gap-xs">
			<span class={text({ size: 'sm', weight: 'medium', color: 'text' })}>{cvData.name}</span>
			<span class={label({ size: 'xs', color: 'subtle' })}>{cvData.jobTitle}</span>
			<span class={`${label({ size: '2xs', color: 'subtle' })} lowercase`}>education ({cvData.education.length})</span>
		</div>
	</section>
</div>

<style>
	.hero-row {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-start;
		justify-content: space-between;
		margin-bottom: var(--space-xl);
		padding-top: var(--space-md);
		gap: var(--space-2xl);
	}
	.hero-text {
		flex: 1.618 1 320px;
		max-width: 50ch;
		display: flex;
		flex-direction: column;
		gap: var(--space-lg);
	}
	.hero-donut {
		flex: 1 1 280px;
		max-width: 600px;
		display: flex;
		justify-content: center;
		align-items: center;
		min-width: 0;
		overflow: hidden;
		position: relative;
	}

	@media (max-width: 860px) {
		.hero-row {
			flex-direction: column;
			align-items: center;
		}
		.hero-text {
			max-width: 100%;
			flex: 1 1 auto;
			text-align: center;
		}
		.hero-donut {
			flex: 1 1 auto;
			width: 100%;
			max-width: 100%;
		}
	}

	.works-row {
		display: flex; align-items: center; gap: var(--space-md);
		padding: var(--space-sm) 0;
	}
	.works-date {
		min-width: 5ch; flex-shrink: 0; font-variant-numeric: tabular-nums;
		line-height: 1;
	}
	.works-title { flex: 1; line-height: calc(var(--line-height-snug) * 1.1); }
	.works-links {
		display: flex; gap: var(--space-sm); flex-shrink: 0; align-items: center;
	}
	.works-link {
		text-decoration: none; line-height: 1;
	}
	.works-link:hover { text-decoration: underline; }

	li[data-highlight]:not([data-highlight="0"]) {
		padding: var(--space-sm);
		border-radius: var(--radius-sm);
	}
	li[data-highlight="3"] { background: var(--color-electric-green); color: #000; }
	li[data-highlight="4"] { background: var(--color-orange); color: #000; }
	li[data-highlight="5"] { background: var(--color-ocean); color: #000; }
	li[data-highlight="6"] { background: var(--color-gold); color: #000; }
	li[data-highlight="7"] { background: var(--color-pink); color: #000; }
	li[data-highlight="8"] { background: var(--color-cloud); color: #000; }
	li[data-highlight="9"] { background: var(--color-red); color: #fff; }
	li[data-highlight="1"] { background: hsl(50, 100%, 88%); }
	li[data-highlight="2"] { background: hsl(140, 60%, 88%); }

	/* Theme-independent text ink on highlight chips. Selector specificity
	   (0,3,1) beats the `.text-text`/`.text-accent` !important utilities (0,1,0)
	   so the row text stays legible in BOTH light and full-black dark themes. */
	li[data-highlight]:not([data-highlight="0"]) .works-date,
	li[data-highlight]:not([data-highlight="0"]) .works-title,
	li[data-highlight]:not([data-highlight="0"]) .works-link {
		color: var(--color-highlight-ink) !important;
	}
	li[data-highlight="9"] .works-date,
	li[data-highlight="9"] .works-title,
	li[data-highlight="9"] .works-link {
		color: var(--color-highlight-ink-inverse) !important;
	}

	/* Nested LIKES children get a quiet "you are here" hover tint. It's a
	   pseudo-element behind the text whose opacity fades in — opacity is
	   GPU-composited, so there's no layout or paint cost per frame and it stays
	   crisp. Fast (140ms ease-out) and faint: a hint, not a panel. */
	.likes-nest__item {
		position: relative;
	}
	.likes-nest__item::before {
		content: '';
		position: absolute;
		inset: -0.5rem -0.75rem;
		z-index: -1;
		border-radius: var(--radius-md, 8px);
		background: var(--color-accent-subtle);
		opacity: 0;
		transition: opacity 140ms cubic-bezier(0.23, 1, 0.32, 1);
	}
	/* Gate hover behind a real pointer so taps on touch don't latch the tint. */
	@media (hover: hover) and (pointer: fine) {
		.likes-nest__item:hover::before {
			opacity: 0.55;
		}
	}
	.likes-nest__item:focus-within::before {
		opacity: 0.55;
	}
	@media (prefers-reduced-motion: reduce) {
		.likes-nest__item::before {
			transition-duration: 80ms;
		}
	}
</style>
