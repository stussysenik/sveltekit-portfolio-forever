<script lang="ts">
	import { galleryItems, type GalleryItem } from '$lib/data/content';
	import { heading, text, label } from '$lib/styles/typography';

	const categoryColors: Record<string, string> = {
		design: 'var(--color-design)',
		technology: 'var(--color-technology)',
		art: 'var(--color-art)',
		film: 'var(--color-film)',
	};

	const categories = ['all', 'design', 'technology', 'art', 'film'];

	const extendedGallery: GalleryItem[] = [
		...galleryItems,
		{ id: 'exp-1', title: 'Raymarching', thumbnail: '', category: ['technology'], year: 2023 },
		{ id: 'exp-2', title: 'Generative Type', thumbnail: '', category: ['design', 'technology'], year: 2023 },
		{ id: 'exp-3', title: 'Sound Visual', thumbnail: '', category: ['art', 'technology'], year: 2022 },
		{ id: 'exp-4', title: 'Arch Render', thumbnail: '', category: ['design'], year: 2021 },
		{ id: 'exp-5', title: 'Documentary', thumbnail: '', category: ['film'], year: 2022 },
		{ id: 'exp-6', title: 'WebGPU Particles', thumbnail: '', category: ['technology'], year: 2024 },
		{ id: 'exp-7', title: 'Brand System', thumbnail: '', category: ['design'], year: 2021 },
		{ id: 'exp-8', title: 'Installation', thumbnail: '', category: ['art', 'technology'], year: 2020 },
		{ id: 'exp-9', title: 'Music Video', thumbnail: '', category: ['film', 'art'], year: 2019 },
		{ id: 'exp-10', title: 'CAD Study', thumbnail: '', category: ['design'], year: 2023 },
		{ id: 'exp-11', title: 'Shader Art', thumbnail: '', category: ['technology', 'art'], year: 2024 },
		{ id: 'exp-12', title: 'Product Viz', thumbnail: '', category: ['design'], year: 2022 },
		{ id: 'exp-13', title: 'Exp. Film', thumbnail: '', category: ['film'], year: 2021 },
		{ id: 'exp-14', title: 'Kinetic', thumbnail: '', category: ['art'], year: 2020 },
		{ id: 'exp-15', title: 'Real-time GFX', thumbnail: '', category: ['technology'], year: 2024 },
		{ id: 'exp-16', title: 'Motion Sys', thumbnail: '', category: ['design'], year: 2023 },
	];

	let activeFilter = $state('all');

	let filteredItems = $derived(
		activeFilter === 'all'
			? extendedGallery
			: extendedGallery.filter(item => item.category.includes(activeFilter as any))
	);

	function getPlaceholderColor(item: GalleryItem): string {
		const cat = item.category[0];
		return categoryColors[cat] || 'var(--color-text-subtle)';
	}
</script>

<svelte:head>
	<title>Gallery</title>
</svelte:head>

<section>
	<div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color">
		<span class="text-accent text-sm">◆</span>
		<h1 class={heading({ level: 'section' })}>GALLERY</h1>
		<span class={label({ size: '2xs', color: 'subtle' })}>({filteredItems.length})</span>
		<div class="ml-auto flex gap-xs">
			{#each categories as cat}
				<button
					onclick={() => activeFilter = cat}
					class="font-mono text-2xs px-2 py-0.5 rounded-sm border transition-colors"
					class:bg-accent={activeFilter === cat}
					class:text-white={activeFilter === cat}
					class:border-accent={activeFilter === cat}
					class:text-text-muted={activeFilter !== cat}
					class:border-color={activeFilter !== cat}
				>{cat}</button>
			{/each}
		</div>
	</div>
	<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-md">
		{#each filteredItems as item}
			<div class="flex flex-col gap-xs">
				<div class="aspect-square rounded-md border border-color flex items-center justify-center" style="background:{getPlaceholderColor(item)}22">
					<span class="font-mono text-lg text-text-muted">{item.title.slice(0, 2)}</span>
				</div>
				<div class="flex items-baseline justify-between gap-xs px-0.5">
					<span class={text({ size: 'xs', weight: 'medium', color: 'text' })}>{item.title}</span>
					<div class="flex gap-0.5">
						{#each item.category as cat}
							<span class="w-2 h-2 rounded-full inline-block" style="background:{categoryColors[cat] || 'var(--color-text-subtle)'}"></span>
						{/each}
					</div>
				</div>
			</div>
		{/each}
	</div>
</section>
