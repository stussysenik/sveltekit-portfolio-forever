<script lang="ts">
	import { sortedWorks, processSteps, profile, formatDate, getHighlight } from '$lib/data/content';
	import { cvData } from '$lib/data/cv';
	import AsciiDonut from '$lib/components/AsciiDonut.svelte';
	import TableOfContents from '$lib/components/TableOfContents.svelte';
	import { heading, text, label } from '$lib/styles/typography';

	// Sections rendered inline on this single-page home + tracked by the TOC.
	const sections = [
		{ id: 'works', label: 'works' },
		{ id: 'process', label: 'process' },
		{ id: 'photos', label: 'photos' },
		{ id: 'books', label: 'books' },
		{ id: 'likes', label: 'likes' },
		{ id: 'now', label: 'now' },
		{ id: 'cv', label: 'cv' }
	];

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

<TableOfContents {sections} />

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

<div class="flex flex-col">
	<!-- WORKS -->
	<section id="works" class="mb-section-gap">
		<div class="section-head">
			<span class="text-accent text-sm">&#9670;</span>
			<a href="/works" class="section-title">WORKS</a>
			<span class={label({ size: '2xs', color: 'subtle' })}>[{sortedWorks.length}]</span>
			<a href="/works" class="section-more" aria-label="all works">→</a>
		</div>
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
	<section id="process" class="mb-section-gap">
		<div class="section-head">
			<span class="text-accent text-sm">&#9670;</span>
			<a href="/process" class="section-title">PROCESS</a>
			<a href="/process" class="section-more" aria-label="full process">→</a>
		</div>
		<p class={`${text({ size: 'sm', family: 'mono', color: 'muted' })} mb-md`}>REMIX, RE-THINK RE:IMAGINE</p>
		<ol class="flex flex-col gap-xs">
			{#each processSteps as step}
				<li class="flex items-baseline gap-sm">
					<span class={`${label({ size: 'xs', color: 'accent' })} min-w-[2.5ch]`}>{step.number}</span>
					<span class={text({ size: 'sm', weight: 'medium', color: 'text' })}>{step.title}</span>
				</li>
			{/each}
		</ol>
	</section>

	<!-- PHOTOS -->
	<section id="photos" class="mb-section-gap">
		<div class="section-head">
			<span class="text-accent text-sm">&#9670;</span>
			<a href="/photography" class="section-title">PHOTOS</a>
			<a href="/photography" class="section-more" aria-label="all photos">→</a>
		</div>
		<ul class="flex flex-wrap gap-sm">
			{#each photoSeries as s}
				<li class="chip">{s}</li>
			{/each}
		</ul>
	</section>

	<!-- BOOKS -->
	<section id="books" class="mb-section-gap">
		<div class="section-head">
			<span class="text-accent text-sm">&#9670;</span>
			<a href="/books" class="section-title">BOOKS</a>
			<a href="/books" class="section-more" aria-label="all books">→</a>
		</div>
		<div class="flex items-baseline gap-sm flex-wrap">
			<span class={text({ size: 'sm', weight: 'medium', color: 'text' })}>{bookPick.title}</span>
			<span class={label({ size: 'xs', color: 'subtle' })}>{bookPick.author}</span>
			<span class={`${label({ size: '2xs', color: 'subtle' })} lowercase`}>{bookPick.note}</span>
		</div>
	</section>

	<!-- LIKES -->
	<section id="likes" class="mb-section-gap">
		<div class="section-head">
			<span class="text-accent text-sm">&#9670;</span>
			<a href="/likes" class="section-title">LIKES</a>
			<a href="/likes" class="section-more" aria-label="all likes">→</a>
		</div>
		<div class="flex items-baseline gap-sm flex-wrap">
			<span class={text({ size: 'sm', weight: 'medium', color: 'text' })}>{likePick.title}</span>
			<span class={`${label({ size: '2xs', color: 'subtle' })} lowercase`}>{likePick.meta}</span>
		</div>
	</section>

	<!-- NOW -->
	<section id="now" class="mb-section-gap">
		<div class="section-head">
			<span class="text-accent text-sm">&#9670;</span>
			<a href="/now" class="section-title">NOW</a>
			<a href="/now" class="section-more" aria-label="now page">→</a>
		</div>
		<p class={text({ size: 'sm', family: 'mono', color: 'muted' })}>{nowTeaser}</p>
	</section>

	<!-- CV -->
	<section id="cv" class="mb-section-gap">
		<div class="section-head">
			<span class="text-accent text-sm">&#9670;</span>
			<a href="/cv" class="section-title">CV</a>
			<a href="/cv" class="section-more" aria-label="full cv">→</a>
		</div>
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

	/* shared section header — title links to the full route, → reinforces it */
	.section-head {
		display: flex;
		align-items: baseline;
		gap: var(--space-sm);
		margin-bottom: var(--space-lg);
		padding-bottom: var(--space-sm);
		border-bottom: 1px solid var(--color-border);
		scroll-margin-top: var(--space-2xl);
	}
	.section-title {
		font-family: var(--font-mono);
		font-size: var(--font-size-base);
		font-weight: 600;
		letter-spacing: 0.04em;
		color: var(--color-text);
		text-decoration: none;
	}
	.section-title:hover {
		color: var(--color-accent);
	}
	.section-more {
		margin-left: auto;
		font-family: var(--font-mono);
		font-size: var(--font-size-sm);
		color: var(--color-text-subtle);
		text-decoration: none;
		transition: transform 0.15s ease, color 0.15s ease;
	}
	.section-more:hover {
		color: var(--color-accent);
		transform: translateX(3px);
	}
	section[id] {
		scroll-margin-top: var(--space-2xl);
	}

	.chip {
		font-family: var(--font-mono);
		font-size: var(--font-size-xs);
		color: var(--color-text-muted);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-sm);
		padding: var(--space-2xs) var(--space-sm);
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
</style>
