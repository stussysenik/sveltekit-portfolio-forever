<script lang="ts">
	import { profile } from '$lib/data/content';
	import { heading, text, label } from '$lib/styles/typography';

	const categories = [
		{
			title: 'BOOKS / READS',
			items: [
				'Pale Fire — Vladimir Nabokov',
				'House of Leaves — Mark Z. Danielewski',
				'Neuromancer — William Gibson',
				'Design as Art — Bruno Munari',
				'The Poetics of Space — Gaston Bachelard',
			]
		},
		{
			title: 'FILMS / DIRECTORS',
			items: [
				'Andrei Tarkovsky — Stalker, Mirror',
				'Wong Kar-wai — Chungking Express, In the Mood for Love',
				'David Lynch — Mulholland Drive, Twin Peaks',
				'Satoshi Kon — Paprika, Perfect Blue',
				'Béla Tarr — Sátántangó, Werckmeister Harmonies',
			]
		},
		{
			title: 'MUSIC / SOUND',
			items: [
				'Aphex Twin — Selected Ambient Works',
				'Oneohtrix Point Never — Again',
				'Radiohead — Kid A / Amnesiac',
				'Jon Hopkins — Singularity',
				'Boards of Canada — Music Has the Right to Children',
			]
		},
		{
			title: 'TOOLS / SOFTWARE',
			items: [
				'Three.js / React Three Fiber',
				'Unreal Engine 5',
				'Blender',
				'Ableton Live',
				'DaVinci Resolve',
				'SvelteKit',
				'Rust / WebGPU',
			]
		},
		{
			title: 'IDEAS / CONCEPTS',
			items: [
				'Cybernetic serendipity',
				'Procedural generation as aesthetic practice',
				'Liminal spaces in digital and physical',
				'The aesthetics of imperfection / wabi-sabi',
				'Slow technology / calm computing',
				'Creative coding as a form of sketching',
			]
		},
	];
</script>

<svelte:head>
	<title>Likes · {profile.name}</title>
</svelte:head>

<div class="flex flex-col gap-xl max-w-prose">
	<section>
		<div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color">
			<span class="text-accent text-sm">◆</span>
			<h1 class={heading({ level: 'section' })}>THINGS I LIKE</h1>
			<span class={label({ size: '2xs', color: 'subtle' })}>curated list</span>
		</div>
		<div class="flex flex-col gap-lg">
			{#each categories as category}
				<div>
					<h2 class={`${label({ size: 'xs', upper: true, color: 'muted' })} mb-md`}>{category.title}</h2>
					<ul class="flex flex-col gap-xs">
						{#each category.items as item}
							<li class={text({ size: 'sm', color: 'secondary' })}>{item}</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</section>
</div>
