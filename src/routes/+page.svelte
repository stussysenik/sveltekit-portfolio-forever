<script lang="ts">
	import { sortedWorks, profile, formatDate, getHighlight } from '$lib/data/content';
	import AsciiDonut from '$lib/components/AsciiDonut.svelte';
	import { heading, text, label } from '$lib/styles/typography';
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
		<!-- <p class={text({ size: 'sm', family: 'mono', color: 'muted' })}>{profile.shortBio}</p> -->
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
	<section class="mb-section-gap">
		<div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color">
			<span class="text-accent text-sm">&#9670;</span>
			<h2 class={heading({ level: 'section' })}>WORKS</h2>
			<span class={label({ size: '2xs', color: 'subtle' })}>[{sortedWorks.length}]</span>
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

	<!-- IDENTITY section archived — commit 7c8d09d, mapped domains to /photography -->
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
</style>
