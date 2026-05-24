<script lang="ts">
	import { profile } from '$lib/data/content';
</script>

<svelte:head>
	<title>Minor | {profile.name}</title>
</svelte:head>

<div class="max-w-prose">
	<section>
		<div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color">
			<span class="text-accent text-sm">◆</span>
			<h1 class="font-sans text-xs font-600 tracking-widest text-text">MINOR</h1>
		</div>
		<p class="text-sm text-text-muted font-mono">Minor works and side projects.</p>
	</section>
</div>
