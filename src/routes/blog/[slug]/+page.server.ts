import type { SanityPost } from '$lib/sanity/types';
import { client } from '$lib/sanity/client';
import { postBySlugQuery } from '$lib/sanity/queries';

export async function load({ params }) {
	const post: SanityPost | null = await client.fetch(postBySlugQuery, { slug: params.slug });
	return { post };
}
