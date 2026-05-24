<script lang="ts">
	import { sortedWorks, profile, formatDate, getHighlight } from '$lib/data/content';
	import AsciiDonut from '$lib/components/AsciiDonut.svelte';
	import Elevator from '$lib/components/Elevator.svelte';
</script>

<svelte:head>
	<title>Stüssy Senik</title>
	<meta name="description" content={profile.shortBio} />
</svelte:head>

<div class="flex flex-wrap items-start justify-between mb-xl pt-md gap-2xl">
	<div class="flex flex-col gap-lg" style="max-width:50ch;flex:1.618 1 320px">
		<div class="flex flex-col gap-sm">
			<h1 class="font-sans text-display font-500 tracking-tighter leading-tight text-text">{profile.name}</h1>
			<p class="font-mono text-lg font-normal text-text-secondary leading-snug">{profile.taglines[0]?.text}</p>
		</div>
		<p class="font-mono text-sm font-normal text-text-muted leading-relaxed">{profile.shortBio}</p>
		<div class="flex items-center gap-md text-sm text-text-subtle pt-xs">
			<span>{profile.location}</span>
		</div>
	</div>
	<div class="flex-1 flex justify-center items-center min-w-[280px] max-w-[600px] relative" style="flex:1 1 280px">
		<div class="absolute w-4/5 h-4/5 rounded-full opacity-15 -z-1" style="background:radial-gradient(circle, var(--color-accent-subtle), transparent)"></div>
		<AsciiDonut />
	</div>
</div>

<div class="flex flex-col">
	<section class="mb-section-gap">
		<div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color">
			<span class="text-accent text-sm">◆</span>
			<h2 class="font-sans text-xs font-600 tracking-widest text-text">WORKS</h2>
			<span class="font-mono text-2xs text-text-subtle">[{sortedWorks.length}]</span>
		</div>
		<ul class="flex flex-col gap-sm">
			{#each sortedWorks as entry}
				<li class="flex items-baseline gap-md px-0 py-sm" data-highlight={getHighlight(entry)}>
					<span class="font-mono text-xs text-text-subtle min-w-[5ch] flex-shrink-0 font-variant-tabular">{formatDate(entry)}</span>
					<span class="text-sm text-text font-450 flex-1">{entry.title}</span>
					{#if entry.links && entry.links.length > 0}
						<span class="flex gap-sm">
							{#each entry.links as link}
								<a href={link.url} class="font-mono text-xs text-accent no-underline hover:underline">{link.label}</a>
							{/each}
						</span>
					{/if}
				</li>
			{/each}
		</ul>
	</section>

	<section class="mb-section-gap">
		<div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color">
			<span class="text-accent text-sm">◆</span>
			<h2 class="font-sans text-xs font-600 tracking-widest text-text">IDENTITY</h2>
		</div>
		<div class="flex flex-wrap items-baseline justify-between gap-md py-xl font-mono text-xs text-text-subtle">
			<span class="inline-flex items-baseline gap-xs">
				<a href="https://mxzou.com" target="_blank" rel="noopener noreferrer" class="text-text-muted no-underline hover:text-accent">mxzou.com</a>
				<span class="opacity-40">·</span>
				<span class="text-text-subtle">main</span>
			</span>
			<span class="inline-flex items-baseline gap-xs">
				<a href="https://mengxuanzou.com" target="_blank" rel="noopener noreferrer" class="text-text-muted no-underline hover:text-accent">mengxuanzou.com</a>
				<span class="opacity-40">·</span>
				<span class="text-text-subtle">filmmaking</span>
			</span>
			<span class="inline-flex items-baseline gap-xs">
				<a href="https://stussysenik.com" target="_blank" rel="noopener noreferrer" class="text-text-muted no-underline hover:text-accent">stussysenik.com</a>
				<span class="opacity-40">·</span>
				<span class="text-text-subtle">dev + creative</span>
			</span>
		</div>
	</section>
</div>

<Elevator showAfter={400} />

<style>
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
