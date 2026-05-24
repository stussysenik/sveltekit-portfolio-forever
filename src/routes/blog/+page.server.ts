import type { SanityPost } from '$lib/sanity/types';
import { client } from '$lib/sanity/client';
import { postsQuery } from '$lib/sanity/queries';

export async function load() {
	const posts: SanityPost[] = await client.fetch(postsQuery);
	return { posts };
}
