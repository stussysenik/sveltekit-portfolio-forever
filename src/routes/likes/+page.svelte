<script lang="ts">
	import { profile } from '$lib/data/content';

	const words = ['everything', 'peace', 'freedom', 'love', 'adventure', 'magic', 'growth', 'balance', 'courage', 'abundance'];
	const categories = [
		{ title: 'BOTTLED WISHES/GOALS FOR THIS YEAR', items: [words[Math.floor(Math.random() * words.length)]] },
	];
</script>

<svelte:head>
	<title>Likes · {profile.name}</title>
</svelte:head>

<div class="flex flex-col gap-xl max-w-prose">
	<section>
		<div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color">
			<span class="text-accent text-sm">◆</span>
			<h1 class="font-sans text-xs font-600 tracking-widest text-text">THINGS I LIKE</h1>
			<span class="font-mono text-2xs text-text-subtle">curated list</span>
		</div>
		<div class="flex flex-col gap-lg">
			{#each categories as category}
				<div>
					<h2 class="font-mono text-xs text-text-muted uppercase tracking-wider mb-md">{category.title}</h2>
					<ul class="flex flex-col gap-sm">
						{#each category.items as item}
							<li class="text-sm font-mono text-text-secondary">{item}</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</section>
</div>
