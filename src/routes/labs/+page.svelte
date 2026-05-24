<script lang="ts">
	import { labs as labExperiments } from '$lib/data/labs';
	import ExperimentLoader from '$lib/components/ExperimentLoader.svelte';
</script>

<svelte:head>
	<title>Labs — Experiments</title>
</svelte:head>

<section>
	<div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color">
		<span class="text-accent text-sm">◆</span>
		<h1 class="font-sans text-xs font-600 tracking-widest text-text">LABS</h1>
		<span class="font-mono text-2xs text-text-subtle">({labExperiments.length})</span>
	</div>
	<div class="grid grid-cols-1 md:grid-cols-2 gap-lg">
		{#each labExperiments as experiment}
			<article class="flex flex-col gap-md p-md bg-surface border border-color rounded-md">
				<header class="flex flex-col gap-xs">
					<h2 class="text-sm font-500 text-text">{experiment.title}</h2>
					<p class="text-xs text-text-muted font-mono">{experiment.description}</p>
					<div class="flex gap-xs">
						{#each experiment.requiredFeatures as feature}
							<span class="font-mono text-2xs text-text-subtle uppercase tracking-wider px-1 py-0.5 bg-bg-alt border border-color rounded-sm">{feature}</span>
						{/each}
					</div>
				</header>
				<ExperimentLoader experiment={experiment} />
			</article>
		{/each}
	</div>
</section>
