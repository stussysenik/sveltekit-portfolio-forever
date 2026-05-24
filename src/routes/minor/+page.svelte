<script lang="ts">
	import { profile } from '$lib/data/content';

	const minorWorks = [
		{
			year: '2026',
			title: 'Generative notebook cover designs',
			description: 'Algorithmic patterns for Moleskine covers using procedural geometry'
		},
		{
			year: '2025',
			title: 'Custom font exploration',
			description: 'A parametric monospace typeface built in FontForge and Python'
		},
		{
			year: '2025',
			title: 'Physical computing: persistence of vision',
			description: 'POV display built with Arduino and persistence-of-vision LED strip'
		},
		{
			year: '2024',
			title: 'Generative poetry bot',
			description: 'Twitter bot generating constrained procedural poetry using markov chains'
		},
		{
			year: '2024',
			title: 'Darkroom experiments',
			description: 'Analog photograms and chemigram series exploring light and material'
		},
	];
</script>

<svelte:head>
	<title>Minor | {profile.name}</title>
</svelte:head>

<div class="max-w-prose">
	<section>
		<div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color">
			<span class="text-accent text-sm">◆</span>
			<h1 class="font-sans text-xs font-600 tracking-widest text-text">MINOR</h1>
			<span class="font-mono text-2xs text-text-subtle">({minorWorks.length})</span>
		</div>
		<ul class="flex flex-col gap-md">
			{#each minorWorks as work}
				<li class="flex flex-col gap-xs">
					<div class="flex items-baseline gap-sm">
						<span class="font-mono text-xs text-text-subtle">{work.year}</span>
						<span class="text-sm font-450 text-text">{work.title}</span>
					</div>
					<p class="text-xs text-text-muted font-mono leading-relaxed">{work.description}</p>
				</li>
			{/each}
		</ul>
	</section>
</div>
