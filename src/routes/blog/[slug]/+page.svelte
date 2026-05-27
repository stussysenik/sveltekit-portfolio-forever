<script lang="ts">
	import { PortableText } from '@portabletext/svelte';
	import type { PageData } from './$types';
	import { heading, label } from '$lib/styles/typography';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>{data.post?.title || 'Post'} | Notes</title>
</svelte:head>

{#if data.post}
	<article class="max-w-2xl flex flex-col gap-lg">
		<header class="flex flex-col gap-sm">
			<h1 class={heading({ level: 'page' })}>{data.post.title}</h1>
			<p class={label({ size: 'xs', color: 'muted' })}>
				{new Date(data.post.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
			</p>
		</header>
		<div class="prose prose-sm max-w-none">
			<PortableText value={data.post.body} />
		</div>
	</article>
{/if}
