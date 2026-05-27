<script lang="ts">
	import { profile } from '$lib/data/content';
	import { heading, text, label } from '$lib/styles/typography';

	const categories = [
		{
			title: 'BOOKS / READS',
			items: [
				{ primary: 'Pale Fire', secondary: 'Vladimir Nabokov' },
				{ primary: 'House of Leaves', secondary: 'Mark Z. Danielewski' },
				{ primary: 'Neuromancer', secondary: 'William Gibson' },
				{ primary: 'Design as Art', secondary: 'Bruno Munari' },
				{ primary: 'The Poetics of Space', secondary: 'Gaston Bachelard' },
			]
		},
		{
			title: 'FILMS / DIRECTORS',
			items: [
				{ primary: 'Stalker, Mirror', secondary: 'Andrei Tarkovsky' },
				{ primary: 'Chungking Express, In the Mood for Love', secondary: 'Wong Kar-wai' },
				{ primary: 'Mulholland Drive, Twin Peaks', secondary: 'David Lynch' },
				{ primary: 'Paprika, Perfect Blue', secondary: 'Satoshi Kon' },
				{ primary: 'Sátántangó, Werckmeister Harmonies', secondary: 'Béla Tarr' },
			]
		},
		{
			title: 'MUSIC / SOUND',
			items: [
				{ primary: 'Selected Ambient Works', secondary: 'Aphex Twin' },
				{ primary: 'Again', secondary: 'Oneohtrix Point Never' },
				{ primary: 'Kid A / Amnesiac', secondary: 'Radiohead' },
				{ primary: 'Singularity', secondary: 'Jon Hopkins' },
				{ primary: 'Music Has the Right to Children', secondary: 'Boards of Canada' },
			]
		},
		{
			title: 'TOOLS / SOFTWARE',
			items: [
				{ primary: 'Three.js / React Three Fiber', secondary: '3D on the web' },
				{ primary: 'Unreal Engine 5', secondary: 'realtime rendering' },
				{ primary: 'Blender', secondary: 'modeling & animation' },
				{ primary: 'Ableton Live', secondary: 'production' },
				{ primary: 'DaVinci Resolve', secondary: 'color & edit' },
				{ primary: 'SvelteKit', secondary: 'the framework' },
				{ primary: 'Rust / WebGPU', secondary: 'native compute' },
			]
		},
		{
			title: 'IDEAS / CONCEPTS',
			items: [
				{ primary: 'Cybernetic serendipity', secondary: 'the happy accident' },
				{ primary: 'Procedural generation as aesthetic practice', secondary: 'code as brush' },
				{ primary: 'Liminal spaces in digital and physical', secondary: 'threshold zones' },
				{ primary: 'The aesthetics of imperfection', secondary: 'wabi-sabi' },
				{ primary: 'Slow technology / calm computing', secondary: 'against urgency' },
				{ primary: 'Creative coding as a form of sketching', secondary: 'thinking through making' },
			]
		},
	];
</script>

<svelte:head>
	<title>Likes · {profile.name}</title>
</svelte:head>

<div class="flex flex-col" style="max-width:65ch">
	<header class="mb-2xl">
		<div class="flex items-baseline gap-sm mb-sm pb-sm border-b border-color">
			<span class="text-accent text-sm leading-none">&#9670;</span>
			<h1 class={heading({ level: 'page' })}>Things I Like</h1>
			<span class={label({ size: 'xs', color: 'subtle' })}>[curated]</span>
		</div>
		<p class={text({ size: 'sm', color: 'muted', leading: 'relaxed' })}>
			A living index of books, films, music, tools, and ideas. Each entry a signal in the noise.
		</p>
	</header>

	<div class="flex flex-col">
		{#each categories as category, ci}
			<section class="likes-section" class:likes-section-last={ci === categories.length - 1}>
				<h2 class={label({ size: 'sm', upper: true, color: 'muted' })}>{category.title}</h2>
				<ul class="likes-list">
					{#each category.items as item}
						<li class="likes-item">
							<span class={text({ size: 'sm', weight: 'medium', color: 'text', leading: 'snug' })}>{item.primary}</span>
							<span class={label({ size: '2xs', color: 'subtle' })}>{item.secondary}</span>
						</li>
					{/each}
				</ul>
			</section>
		{/each}
	</div>
</div>

<style>
	.likes-section {
		padding: var(--space-lg) 0;
		border-bottom: 1px solid var(--border-color-subtle);
	}
	.likes-section-last {
		border-bottom: none;
		padding-bottom: 0;
	}
	.likes-list {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: var(--space-xs);
		margin-top: var(--space-sm);
	}
	.likes-item {
		display: flex;
		align-items: baseline;
		gap: var(--space-sm);
	}
	.likes-item::before {
		content: '—';
		color: var(--color-text-subtle);
		opacity: 0.35;
		flex-shrink: 0;
	}
</style>
