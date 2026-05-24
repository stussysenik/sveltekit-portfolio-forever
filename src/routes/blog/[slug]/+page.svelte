<script lang="ts">
	import { PortableText } from '@portabletext/svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>{data.post?.title || 'Post'} | Notes</title>
</svelte:head>

{#if data.post}
	<article class="max-w-2xl flex flex-col gap-lg">
		<header class="flex flex-col gap-sm">
			<h1 class="font-sans text-2xl font-500 text-text">{data.post.title}</h1>
			<p class="font-mono text-xs text-text-muted">
				{new Date(data.post.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
			</p>
		</header>
		<div class="prose prose-sm max-w-none">
			<PortableText value={data.post.body} />
		</div>
	</article>
{/if}
