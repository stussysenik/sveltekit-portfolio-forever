<script lang="ts">
	import { heading, text, label } from '$lib/styles/typography';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let sortedNotes = $derived(
		[...(data.posts || [])].sort(
			(a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
		)
	);

	let allTags = $derived(
		Array.from(new Set(sortedNotes.flatMap(note => note.tags || []))).sort()
	);

	let activeTag = $state<string | null>(null);

	function toggleTag(tag: string) { activeTag = activeTag === tag ? null : tag; }

	let filteredNotes = $derived(
		activeTag
			? sortedNotes.filter(note => (note.tags || []).includes(activeTag!))
			: sortedNotes
	);

	function formatDate(dateStr: string): string {
		return new Date(dateStr).toLocaleDateString('en-US', {
			year: 'numeric', month: 'short', day: 'numeric',
		});
	}
</script>

<svelte:head>
	<title>Short notes | Technical Opinions & Tutorials</title>
	<meta name="description" content="Atomic notes on WebGPU, graphics programming, and creative technology" />
	<link rel="alternate" type="application/rss+xml" title="RSS Feed" href="/feed.xml" />
	<link rel="alternate" type="application/json" title="JSON Feed" href="/feed.json" />
</svelte:head>

<article class="max-w-2xl">
	<header class="flex flex-col gap-sm mb-xl">
		<h1 class={heading({ level: 'page' })}>Notes</h1>
		<p class={label({ size: 'xs', color: 'muted' })}>{filteredNotes.length} entries</p>
		{#if allTags.length > 0}
			<div class="flex flex-wrap gap-xs">
				<button onclick={() => activeTag = null} class={`${label({ size: '2xs' })} px-2 py-0.5 rounded-sm border transition-colors`} class:bg-accent={!activeTag} class:text-white={!activeTag} class:border-accent={!activeTag} class:text-text-muted={!!activeTag} class:border-color={!!activeTag}>all</button>
				{#each allTags as tag}
					<button onclick={() => toggleTag(tag)} class={`${label({ size: '2xs' })} px-2 py-0.5 rounded-sm border transition-colors`} class:bg-accent={activeTag === tag} class:text-white={activeTag === tag} class:border-accent={activeTag === tag} class:text-text-muted={activeTag !== tag} class:border-color={activeTag !== tag}>{tag}</button>
				{/each}
			</div>
		{/if}
	</header>

	<div class="flex flex-col gap-md">
		{#each filteredNotes as note}
			<article class="flex flex-col gap-xs p-md bg-surface border border-color rounded-md hover:border-accent transition-colors">
				<a href={`/blog/${note.slug.current}`} class="no-underline">
					<h2 class={`${text({ size: 'sm', weight: 'medium' })} hover:text-accent transition-colors`}>{note.title}</h2>
				</a>
				<p class={label({ size: 'xs', color: 'muted' })}>{formatDate(note.publishedAt)}</p>
				{#if note.tags && note.tags.length > 0}
					<div class="flex gap-xs">
						{#each note.tags as tag}
							<span class={`${label({ size: '2xs', color: 'subtle' })} bg-bg-alt px-1 py-0.5 rounded-sm`}>{tag}</span>
						{/each}
					</div>
				{/if}
			</article>
		{/each}
	</div>
</article>
