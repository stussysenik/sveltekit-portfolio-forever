<script lang="ts">
	import { PortableText } from '@portabletext/svelte';
	import type { PortableTextComponents } from '@portabletext/svelte';
	import type { PageData } from './$types';
	import { heading, label } from '$lib/styles/typography';
	import { urlFor } from '$lib/sanity/image';
	import PortableTextImage from '$lib/components/PortableTextImage.svelte';

	const components: PortableTextComponents = {
		types: {
			image: PortableTextImage,
		},
	};

	let { data }: { data: PageData } = $props();

	let formattedDate = $derived(
		data.post?.publishedAt
			? new Date(data.post.publishedAt).toLocaleDateString('en-US', {
					year: 'numeric',
					month: 'long',
					day: 'numeric',
			  })
			: ''
	);

	let isoDate = $derived(
		data.post?.publishedAt
			? new Date(data.post.publishedAt).toISOString().split('T')[0]
			: ''
	);

	let readTime = $derived(
		data.post?.body
			? Math.max(1, Math.ceil(
					data.post.body.reduce((count, block) => {
						if (block._type !== 'block' || !block.children) return count;
						return count + block.children.reduce((c: number, child: any) =>
							typeof child.text === 'string' ? c + child.text.split(/\s+/).length : c, 0);
					}, 0) / 200
			  ))
			: 1
	);
</script>

<svelte:head>
	<title>{data.post?.title || 'Post'} | Notes</title>
	{#if data.post?.excerpt}
		<meta name="description" content={data.post.excerpt} />
	{/if}
</svelte:head>

{#if data.post}
	<article class="post-container">
		<header class="post-header">
			<a href="/blog" class="post-back">&larr; Notes</a>
			<h1 class={heading({ level: 'page' })}>{data.post.title}</h1>
			<div class="post-meta">
				<time datetime={isoDate} class="post-date">{formattedDate}</time>
				<span class="post-read">{readTime} min read</span>
			</div>
			{#if data.post.tags && data.post.tags.length > 0}
				<div class="post-tags">
					{#each data.post.tags as tag}
						<span class="post-tag">{tag}</span>
					{/each}
				</div>
			{/if}
		</header>

		{#if data.post.image?.asset}
			<img
				class="post-featured-image"
				src={urlFor(data.post.image).url()}
				alt={data.post.title}
				loading="lazy"
			/>
		{/if}

		<div class="prose prose-sm max-w-none post-body">
			<PortableText value={data.post.body} {components} />
		</div>

		<footer class="post-footer">
			<hr class="post-hr" />
			<div class="post-footer-links">
				<a href="/blog" class="post-footer-link">&larr; All notes</a>
				<a href="/" class="post-footer-link">Home</a>
			</div>
		</footer>
	</article>
{/if}

<style>
	.post-container {
		max-width: 48rem;
		margin: 0 auto;
	}

	.post-featured-image {
		width: 100%;
		height: auto;
		border-radius: 6px;
		border: 1px solid var(--border-color-subtle);
		margin-bottom: var(--space-xl);
	}

	.post-header {
		margin-bottom: var(--space-xl);
		padding-bottom: var(--space-lg);
		border-bottom: 1px solid var(--border-color-subtle);
	}

	.post-back {
		display: inline-block;
		font-family: var(--font-mono);
		font-size: var(--font-size-2xs);
		color: var(--color-text-subtle);
		text-decoration: none;
		margin-bottom: var(--space-md);
		transition: color 0.15s ease;
	}
	.post-back:hover {
		color: var(--color-accent);
	}

	.post-meta {
		display: flex;
		align-items: center;
		gap: var(--space-md);
		margin-top: var(--space-sm);
	}

	.post-date {
		font-family: var(--font-mono);
		font-size: var(--font-size-xs);
		color: var(--color-text-muted);
	}

	.post-read {
		font-family: var(--font-mono);
		font-size: var(--font-size-2xs);
		color: var(--color-text-subtle);
		padding: 1px 8px;
		border: 1px solid var(--border-color-subtle);
		border-radius: 999px;
	}

	.post-tags {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-xs);
		margin-top: var(--space-md);
	}

	.post-tag {
		font-family: var(--font-mono);
		font-size: var(--font-size-3xs);
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--color-accent);
		background: oklch(0.932 0.042 264);
		padding: 2px 8px;
		border-radius: 3px;
	}

	.post-body {
		font-size: var(--font-size-sm);
		line-height: 1.7;
	}

	.post-body :global(h1) {
		font-size: var(--font-size-xl);
		font-weight: 600;
		letter-spacing: -0.025em;
		margin: var(--space-xl) 0 var(--space-sm);
	}
	.post-body :global(h2) {
		font-size: var(--font-size-lg);
		font-weight: 600;
		letter-spacing: -0.02em;
		margin: var(--space-lg) 0 var(--space-xs);
	}
	.post-body :global(h3) {
		font-size: var(--font-size-base);
		font-weight: 600;
		margin: var(--space-md) 0 var(--space-xs);
	}
	.post-body :global(p) {
		margin: var(--space-md) 0;
	}
	.post-body :global(a) {
		color: var(--color-accent);
		text-decoration: underline;
		text-underline-offset: 2px;
	}
	.post-body :global(a:hover) {
		color: var(--color-accent-hover);
	}
	.post-body :global(blockquote) {
		border-left: 3px solid var(--color-accent);
		padding-left: var(--space-md);
		margin: var(--space-lg) 0;
		color: var(--color-text-secondary);
		font-style: italic;
	}
	.post-body :global(code) {
		font-family: var(--font-mono);
		font-size: 0.875em;
		background: var(--color-bg-alt);
		padding: 2px 6px;
		border-radius: 3px;
		border: 1px solid var(--border-color-subtle);
	}
	.post-body :global(pre) {
		font-family: var(--font-mono);
		font-size: var(--font-size-2xs);
		background: var(--color-bg-alt);
		border: 1px solid var(--border-color);
		border-radius: 8px;
		padding: var(--space-md);
		overflow-x: auto;
		margin: var(--space-lg) 0;
	}
	.post-body :global(img) {
		max-width: 100%;
		height: auto;
		border-radius: 6px;
		border: 1px solid var(--border-color-subtle);
		margin: var(--space-lg) 0;
	}
	.post-body :global(hr) {
		border: none;
		border-top: 1px solid var(--border-color-subtle);
		margin: var(--space-xl) 0;
	}
	.post-body :global(ul), .post-body :global(ol) {
		padding-left: var(--space-lg);
		margin: var(--space-md) 0;
	}
	.post-body :global(li) {
		margin: var(--space-xs) 0;
	}

	.post-footer {
		margin-top: var(--space-3xl);
	}

	.post-hr {
		border: none;
		border-top: 1px solid var(--border-color-subtle);
		margin-bottom: var(--space-lg);
	}

	.post-footer-links {
		display: flex;
		gap: var(--space-xl);
	}

	.post-footer-link {
		font-family: var(--font-mono);
		font-size: var(--font-size-2xs);
		color: var(--color-text-muted);
		text-decoration: none;
		transition: color 0.15s ease;
	}
	.post-footer-link:hover {
		color: var(--color-accent);
	}
</style>
