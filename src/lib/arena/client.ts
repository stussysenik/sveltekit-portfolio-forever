// Server-only Are.na v3 client for the /likes board.
//
// WHY v3 (not the classic v2 public API): the `friendly-reminder` channel is
// private, and the personal access token we hold authenticates ONLY against
// `api.are.na/v3` (v2 rejects it with 401 "Invalid credentials"). So we read
// v3 with a Bearer header. The token lives in `$env/dynamic/private`, which
// SvelteKit refuses to bundle into client code — it never reaches the browser.
//
// This module exposes one function, `fetchLikes(fetch)`, returning the fully
// normalized `LikesData`. Both the page `load()` and the polling endpoint call
// it, so there is exactly one place that knows Are.na's wire format.

import { env } from '$env/dynamic/private';
import type { BlockKind, LikeBlock, LikeChannel, LikeImage, LikesData } from './types';

const BASE = 'https://api.are.na/v3';
const SLUG = 'friendly-reminder-z4qccthimes';
const PER_PAGE = 100;
const MAX_PAGES = 20; // safety rail; a personal board is nowhere near 2000 blocks

/** Minimal typed view of the bits of an Are.na block we actually read. */
type RawRendition = { src: string; src_2x?: string; width?: number; height?: number };
type RawImage = {
	src?: string;
	medium?: RawRendition;
	large?: RawRendition;
	aspect_ratio?: number;
	width?: number;
	height?: number;
	blurhash?: string | null;
	alt_text?: string | null;
};
type RawBlock = {
	id: number;
	type: string; // Image | Link | Text | Media | Embed | Attachment | Channel
	base_type?: string;
	title?: string | null;
	content?: string | null;
	description?: { plain?: string | null } | null;
	source?: { url?: string | null; provider?: { name?: string | null } | null } | null;
	embed?: { type?: string | null } | null;
	attachment?: { url?: string | null } | null;
	image?: RawImage | null;
	created_at: string;
};

async function arena(path: string, fetchFn: typeof fetch): Promise<any> {
	const token = env.ARENA_PERSONAL_ACCESS_TOKEN;
	if (!token) throw new Error('ARENA_PERSONAL_ACCESS_TOKEN is not set');
	const res = await fetchFn(`${BASE}${path}`, {
		headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' }
	});
	if (!res.ok) throw new Error(`Are.na ${path} → HTTP ${res.status}`);
	return res.json();
}

/** Best-effort host extraction for the box's provenance line. */
function hostOf(url: string | null | undefined): string | null {
	if (!url) return null;
	try {
		return new URL(url).hostname.replace(/^www\./, '');
	} catch {
		return null;
	}
}

/** Map an Are.na block `type` to our internal `kind`. */
function kindOf(raw: RawBlock): BlockKind {
	switch (raw.type) {
		case 'Image':
			return 'image';
		case 'Text':
			return 'text';
		case 'Link':
			return 'link';
		case 'Attachment':
			return 'attachment';
		case 'Embed':
		case 'Media':
			return 'embed';
		default:
			// Unknown/new type: fall back by what data it carries.
			return raw.image ? 'image' : 'text';
	}
}

/** Pick the grid rendition (≈1200px) with a retina 2x, plus aspect ratio. */
function normalizeImage(img: RawImage | null | undefined): LikeImage | null {
	if (!img) return null;
	const pick = img.medium ?? img.large;
	const src = pick?.src ?? img.src;
	if (!src) return null;
	const width = pick?.width ?? img.width ?? 0;
	const height = pick?.height ?? img.height ?? 0;
	const aspectRatio = img.aspect_ratio ?? (width && height ? width / height : 1);
	return {
		src,
		src2x: pick?.src_2x ?? null,
		width,
		height,
		aspectRatio,
		blurhash: img.blurhash ?? null,
		alt: img.alt_text ?? null
	};
}

function normalizeBlock(raw: RawBlock): LikeBlock | null {
	if (raw.base_type === 'Channel') return null; // nested channels aren't "likes"
	const kind = kindOf(raw);
	const href = raw.source?.url ?? raw.attachment?.url ?? `https://www.are.na/block/${raw.id}`;
	const text = raw.description?.plain ?? raw.content ?? null;
	return {
		id: raw.id,
		kind,
		title: raw.title?.trim() || null,
		text: text?.trim() || null,
		href,
		domain: raw.source?.provider?.name ?? hostOf(raw.source?.url),
		image: normalizeImage(raw.image),
		isVideo: raw.embed?.type === 'video' || raw.type === 'Media',
		createdAt: raw.created_at
	};
}

function normalizeChannel(meta: any): LikeChannel {
	const slug: string = meta.slug ?? SLUG;
	const ownerSlug: string | undefined = meta.owner?.slug;
	return {
		title: meta.title ?? 'friendly reminder',
		description: meta.description?.plain ?? null,
		slug,
		length: meta.counts?.contents ?? meta.counts?.blocks ?? 0,
		updatedAt: meta.updated_at ?? new Date(0).toISOString(),
		url: ownerSlug ? `https://www.are.na/${ownerSlug}/${slug}` : `https://www.are.na/block/${meta.id}`
	};
}

/**
 * Fetch + normalize the whole board. Never throws: on any failure (missing
 * token, private/closed board, Are.na down) it resolves to `{ ok: false }`
 * with the reason, so callers render a calm fallback instead of a 500.
 *
 * Pass SvelteKit's request-scoped `fetch` from `load`/endpoints so SSR fetches
 * are traced and deduped; defaults to global `fetch` for standalone use.
 */
export async function fetchLikes(fetchFn: typeof fetch = fetch): Promise<LikesData> {
	try {
		const meta = await arena(`/channels/${SLUG}`, fetchFn);
		const blocks: LikeBlock[] = [];
		for (let page = 1; page <= MAX_PAGES; page++) {
			const res = await arena(`/channels/${SLUG}/contents?per=${PER_PAGE}&page=${page}`, fetchFn);
			for (const raw of res.data as RawBlock[]) {
				const block = normalizeBlock(raw);
				if (block) blocks.push(block);
			}
			if (!res.meta?.has_more_pages) break;
		}
		return { channel: normalizeChannel(meta), blocks, ok: true, error: null };
	} catch (err) {
		// Log the real reason (missing token, 401, Are.na down) server-side only —
		// never ship internal detail (env var names, upstream URLs/status) to the
		// client, where it would be recon for an attacker. Callers only read `ok`.
		console.error('[arena] fetchLikes failed:', (err as Error).message);
		return { channel: null, blocks: [], ok: false, error: 'unavailable' };
	}
}
