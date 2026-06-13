/**
 * The merged blog feed — single source of truth for post ORDER.
 *
 * Used by both /blog (the index list) and /blog/[slug] (prev/next
 * navigation), so the "older / newer" links always agree with the index.
 *
 * The `.server.ts` suffix makes SvelteKit enforce that this never leaks
 * into the client bundle — it runs at build time only (site is prerendered).
 */
import type { SanityPost } from '$lib/sanity/types';
import { client } from '$lib/sanity/client';
import { postsQuery } from '$lib/sanity/queries';
import { markdownPostMetas } from '$lib/posts/meta';
import { type BlogPostMeta, wordsToReadTime } from '$lib/posts/types';

/**
 * Drafts kept OUT of production. These posts stay in the Sanity Studio as
 * working drafts but never reach the prerendered site — remove a slug here
 * when its content is ready to publish. (Local markdown drafts have a
 * different home: the gitignored drafts/ folder at the repo root.)
 */
export const DRAFT_SLUGS = new Set(['hello-world', 'interface-design-essays']);

export async function mergedFeed(): Promise<BlogPostMeta[]> {
	const sanityPosts: (SanityPost & { words?: number })[] = await client.fetch(postsQuery);

	const sanity: BlogPostMeta[] = sanityPosts.map((post) => ({
		slug: post.slug.current,
		title: post.title,
		publishedAt: post.publishedAt,
		excerpt: post.excerpt,
		tags: post.tags,
		readTime: wordsToReadTime(post.words ?? 0),
		source: 'sanity' as const,
	}));

	const markdown = markdownPostMetas();

	// Markdown wins slug collisions — a repo post can deliberately override
	// a CMS draft of the same slug without deleting it in the Studio.
	const markdownSlugs = new Set(markdown.map((post) => post.slug));
	return [...markdown, ...sanity.filter((post) => !markdownSlugs.has(post.slug))]
		.filter((post) => !DRAFT_SLUGS.has(post.slug))
		.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

/** Adjacent posts in feed order — `newer` and `older` neighbors of a slug. */
export async function adjacentPosts(slug: string): Promise<{
	newer: BlogPostMeta | null;
	older: BlogPostMeta | null;
}> {
	const feed = await mergedFeed();
	const index = feed.findIndex((post) => post.slug === slug);
	if (index === -1) return { newer: null, older: null };
	return {
		newer: index > 0 ? feed[index - 1] : null,
		older: index < feed.length - 1 ? feed[index + 1] : null,
	};
}
