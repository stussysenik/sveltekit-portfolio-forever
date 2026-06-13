<script lang="ts">
	/**
	 * /friendly-reminder — the Are.na board, embedded and live, on its own.
	 *
	 * /likes is the hub (board + curated collections); this page is JUST the
	 * board, full-width, for when you want to sit with it. Same data source and
	 * same 30s poll as /likes, so the two never disagree.
	 */
	import { profile } from '$lib/data/content';
	import { heading, text } from '$lib/styles/typography';
	import LikesGrid from '$lib/components/likes/LikesGrid.svelte';
	import type { LikesData } from '$lib/arena/types';

	let { data }: { data: LikesData } = $props();

	let channel = $state(data.channel);
	let blocks = $state(data.blocks);
	let live = $state(false);

	function relativeTime(iso: string | undefined): string {
		if (!iso) return '';
		const secs = Math.round((Date.now() - new Date(iso).getTime()) / 1000);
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
			// Offline / transient — keep what we have, retry next tick.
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
	<title>Friendly Reminder · {profile.name}</title>
	<meta name="description" content="A live Are.na board — things worth remembering." />
</svelte:head>

<article class="fr-container">
	<header class="fr-header">
		<div class="flex items-baseline gap-sm mb-xs pb-sm border-b border-color">
			<span class="text-accent text-sm">&#9670;</span>
			<h1 class={heading({ level: 'page' })}>{channel?.title ?? 'friendly-reminder'}</h1>
		</div>
		<p class={text({ size: 'sm', color: 'muted', leading: 'relaxed' })}>
			{channel?.description ?? 'A live Are.na board, embedded. 💙'}
		</p>
		{#if stamp}
			<p class="fr-stamp font-mono">
				<span class="live-dot" class:on={live} aria-hidden="true"></span>
				{stamp}
				{#if channel?.url}
					<span aria-hidden="true">·</span>
					<a href={channel.url} target="_blank" rel="noopener noreferrer" class="fr-source">are.na ↗</a>
				{/if}
			</p>
		{/if}
	</header>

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
	.fr-container {
		max-width: 72rem;
		display: flex;
		flex-direction: column;
		gap: var(--space-2xl);
	}
	.fr-header {
		margin-bottom: var(--space-lg);
	}
	.fr-header p {
		max-width: 45ch;
	}
	.fr-stamp {
		display: flex;
		align-items: center;
		gap: var(--space-xs);
		margin-top: var(--space-sm);
		font-size: var(--font-size-2xs);
		color: var(--color-text-subtle);
		letter-spacing: 0.02em;
	}
	.fr-source {
		color: var(--color-text-subtle);
		text-decoration: none;
		border-bottom: 1px solid transparent;
		transition: color 0.2s ease;
	}
	.fr-source:hover {
		color: var(--color-text-secondary);
	}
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
