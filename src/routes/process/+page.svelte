<script lang="ts">
	import { processSteps, profile } from '$lib/data/content';
</script>

<svelte:head>
	<title>Process | {profile.name}</title>
	<meta name="description" content="How I work" />
</svelte:head>

<div class="flex flex-col gap-xl max-w-prose">
	<header class="flex flex-col gap-sm">
		<h1 class="font-sans text-2xl font-500 tracking-tight text-text">Process</h1>
		<p class="font-mono text-sm text-text-muted">How things get made</p>
	</header>

	<div class="flex flex-col gap-lg">
		{#each processSteps as step, i}
			<div class="flex gap-md items-start">
				<span class="font-mono text-lg font-bold text-accent min-w-[2ch]">{step.number}</span>
				<div class="flex flex-col gap-xs">
					<h2 class="text-sm font-500 text-text">{step.title}</h2>
					{#if step.ascii}
						<pre class="font-mono text-2xs text-text-muted leading-tight">{step.ascii.trim()}</pre>
					{/if}
				</div>
			</div>
		{/each}
	</div>

	<details class="border border-color rounded-md p-md">
		<summary class="font-mono text-xs text-accent cursor-pointer select-none">[ expand: principles ]</summary>
		<ul class="flex flex-col gap-xs mt-md">
			<li class="text-sm text-text-muted font-mono">→ Start with constraints</li>
			<li class="text-sm text-text-muted font-mono">→ Prototype in code</li>
			<li class="text-sm text-text-muted font-mono">→ Details compound</li>
			<li class="text-sm text-text-muted font-mono">→ Document everything</li>
			<li class="text-sm text-text-muted font-mono">→ Ship, then iterate</li>
		</ul>
	</details>
</div>
