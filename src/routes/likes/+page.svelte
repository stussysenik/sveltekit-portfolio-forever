<script lang="ts">
	import { profile } from '$lib/data/content';
	import { heading, text } from '$lib/styles/typography';
	import LikesGrid from '$lib/components/likes/LikesGrid.svelte';
	import LikesCollections from '$lib/components/likes/LikesCollections.svelte';
	import type { LikesData } from '$lib/arena/types';

	let { data }: { data: LikesData } = $props();

	// Seed from the server render, then let the poll keep these live. SvelteKit
	// remounts on navigation, so seeding once is correct.
	let channel = $state(data.channel);
	let blocks = $state(data.blocks);
	let live = $state(false); // pulses briefly when a poll brings new content

	// "actively updating" stamp — humanised last-edit time from Are.na.
	function relativeTime(iso: string | undefined): string {
		if (!iso) return '';
		const then = new Date(iso).getTime();
		const secs = Math.round((Date.now() - then) / 1000);
		if (secs < 60) return 'just now';
		const mins = Math.round(secs / 60);
		if (mins < 60) return `${mins}m ago`;
		const hrs = Math.round(mins / 60);
		if (hrs < 24) return `${hrs}h ago`;
		const days = Math.round(hrs / 24);
		if (days < 30) return `${days}d ago`;
		const months = Math.round(days / 30);
		if (months < 12) return `${months}mo ago`;
		return `${Math.round(months / 12)}y ago`;
	}

	let stamp = $derived(
		channel ? `${channel.length} things · updated ${relativeTime(channel.updatedAt)}` : ''
	);

	// Live polling. Are.na has no push, so we poll our OWN token-safe endpoint —
	// on a 30s heartbeat and whenever the tab regains focus (the moment a user
	// is most likely to have just edited the board in another tab). We only
	// swap state when the content actually changed, so the grid stays still
	// unless there's genuinely something new — then `live` pulses once.
	async function refresh() {
		try {
			const res = await fetch('/likes/feed');
			if (!res.ok) return;
			const next: LikesData = await res.json();
			if (!next.ok || !next.channel) return;
			const changed =
				next.channel.updatedAt !== channel?.updatedAt || next.blocks.length !== blocks.length;
			if (changed) {
				channel = next.channel;
				blocks = next.blocks;
				live = true;
				setTimeout(() => (live = false), 1800);
			}
		} catch {
			// Offline / transient — keep showing what we have, try again next tick.
		}
	}

	$effect(() => {
		const id = setInterval(refresh, 30_000);
		const onFocus = () => document.visibilityState === 'visible' && refresh();
		document.addEventListener('visibilitychange', onFocus);
		window.addEventListener('focus', onFocus);
		return () => {
			clearInterval(id);
			document.removeEventListener('visibilitychange', onFocus);
			window.removeEventListener('focus', onFocus);
		};
	});
</script>

<svelte:head>
	<title>Likes · {profile.name}</title>
</svelte:head>

<article class="likes-container">
	<header class="likes-header">
		<div class="flex items-baseline gap-sm mb-xs pb-sm border-b border-color">
			<h1 class={heading({ level: 'page' })}>{channel?.title ?? 'Things I Like'}</h1>
			<a class="likes-more font-mono" href="/likes/miscellaneous">miscellaneous →</a>
		</div>
		<p class={text({ size: 'sm', color: 'muted', leading: 'relaxed' })}>
			{channel?.description ?? 'Things I appreciate just like the /friendly-reminder 💙'}
		</p>
		{#if stamp}
			<p class="likes-stamp font-mono">
				<span class="live-dot" class:on={live} aria-hidden="true"></span>
				{stamp}
				{#if channel?.url}
					<span aria-hidden="true">·</span>
					<a href={channel.url} target="_blank" rel="noopener noreferrer" class="likes-source"
						>are.na ↗</a
					>
				{/if}
			</p>
		{/if}
	</header>

	<!-- The curated collections under "likes" — same component as the home
	     preview, so the hub and its teaser can't drift apart. -->
	<LikesCollections />

	{#if blocks.length}
		<LikesGrid {blocks} />
	{:else if !data.ok}
		<p class={text({ size: 'sm', color: 'subtle' })}>
			The board's resting for a moment — couldn't reach Are.na. It'll reappear on its own. 💙
		</p>
	{:else}
		<p class={text({ size: 'sm', color: 'subtle' })}>
			Nothing here yet. Add something to the Are.na board and it'll show up. 💙
		</p>
	{/if}
</article>

<style>
	.likes-container {
		max-width: 72rem;
		display: flex;
		flex-direction: column;
		gap: var(--space-2xl);
	}
	.likes-header {
		margin-bottom: var(--space-lg);
	}
	.likes-header p {
		max-width: 45ch;
	}

	.likes-stamp {
		display: flex;
		align-items: center;
		gap: var(--space-xs);
		margin-top: var(--space-sm);
		font-size: var(--font-size-2xs);
		color: var(--color-text-subtle);
		letter-spacing: 0.02em;
	}
	.likes-source {
		color: var(--color-text-subtle);
		text-decoration: none;
		border-bottom: 1px solid transparent;
		transition: color 0.2s ease;
	}
	.likes-source:hover {
		color: var(--color-text-secondary);
	}

	.likes-more {
		margin-left: auto;
		font-size: var(--font-size-2xs);
		color: var(--color-text-subtle);
		text-decoration: none;
		transition: color 0.2s ease;
	}
	.likes-more:hover {
		color: var(--color-accent);
	}

	/* A quiet status light: dim by default, a soft blue pulse when the board
	   has just pulled in something new. The visible "this updates live" signal. */
	.live-dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: var(--color-border-strong, oklch(0.67 0.005 285));
		flex-shrink: 0;
		transition: background 0.3s ease;
	}
	.live-dot.on {
		background: var(--color-accent, oklch(0.546 0.245 264));
		animation: pulse 1.8s ease-out;
	}
	@keyframes pulse {
		0% {
			box-shadow: 0 0 0 0 color-mix(in oklch, var(--color-accent) 60%, transparent);
		}
		100% {
			box-shadow: 0 0 0 8px transparent;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.live-dot.on {
			animation: none;
		}
	}
</style>
