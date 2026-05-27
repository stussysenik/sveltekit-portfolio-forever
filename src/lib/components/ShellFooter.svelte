<script lang="ts">
	import { onMount } from 'svelte';
	import { useMachine } from '@xstate/svelte';
	import { profile } from '$lib/data/content';
	import ThemeSwitcher from './ThemeSwitcher.svelte';
	import FontSwitcher from './FontSwitcher.svelte';
	import { highlightMachine } from '$lib/machines/highlight';

	let { currentPath = '' } = $props();

	let pragueTime = $state('');
	let nycTime = $state('');
	let uptime = $state('');

	$effect(() => {
		const tick = () => {
			const now = new Date();

			try {
				const prg = new Intl.DateTimeFormat('en-US', {
					timeZone: 'Europe/Prague',
					hour: '2-digit', minute: '2-digit',
					hour12: false,
				});
				pragueTime = prg.format(now);
			} catch { pragueTime = '--:--'; }

			try {
				const ny = new Intl.DateTimeFormat('en-US', {
					timeZone: 'America/New_York',
					hour: '2-digit', minute: '2-digit',
					hour12: false,
				});
				nycTime = ny.format(now);
			} catch { nycTime = '--:--'; }
		};

		tick();
		const interval = setInterval(tick, 1000);
		return () => clearInterval(interval);
	});

	onMount(() => {
		const start = Date.now();
		const tickUptime = () => {
			const elapsed = Math.floor((Date.now() - start) / 1000);
			const m = Math.floor(elapsed / 60);
			const s = elapsed % 60;
			uptime = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
		};
		tickUptime();
		const intv = setInterval(tickUptime, 1000);
		return () => clearInterval(intv);
	});
</script>

<footer class="shell-footer">
	<div class="shell-footer-segment">
		<span class="shell-footer-copy">Made with love in Bedstuy</span>
	</div>

	<div class="shell-footer-segment shell-footer-metrics">
		<span class="shell-footer-metric">
			<span class="shell-footer-metric-label">NYC</span>
			<span class="shell-footer-metric-value">{nycTime}</span>
		</span>
		<span class="shell-footer-dot">·</span>
		<span class="shell-footer-metric">
			<span class="shell-footer-metric-label">PRG</span>
			<span class="shell-footer-metric-value">{pragueTime}</span>
		</span>
		<span class="shell-footer-dot">·</span>
		<span class="shell-footer-metric">
			<span class="shell-footer-metric-label">up</span>
			<span class="shell-footer-metric-value">{uptime}</span>
		</span>
		<span class="shell-footer-dot">·</span>
		<span class="shell-footer-metric">
			<span class="shell-footer-metric-label">path</span>
			<span class="shell-footer-metric-value">{currentPath}</span>
		</span>
	</div>

	<div class="shell-footer-segment shell-footer-controls">
		{#if profile.available}
			<span class="shell-footer-status">
				<span class="shell-footer-status-dot"></span>
				<span class="shell-footer-status-label">available</span>
			</span>
			<span class="shell-footer-dot">·</span>
		{/if}
		<button
			onclick={() => window.dispatchEvent(new KeyboardEvent('keydown', { key: '?' }))}
			class="shell-footer-cmd"
		>
			<kbd class="shell-footer-kbd">/</kbd>
			<span class="shell-footer-cmd-label">cmds</span>
		</button>
		<span class="shell-footer-dot">·</span>
		<div class="shell-footer-switchers">
			<ThemeSwitcher />
			<FontSwitcher />
		</div>
	</div>
</footer>

<style>
	.shell-footer {
		position: fixed;
		bottom: var(--space-sm);
		left: var(--space-sm);
		right: var(--space-sm);
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: var(--space-sm) var(--space-md);
		font-family: var(--font-mono);
		font-size: var(--font-size-2xs);
		z-index: 100;
		border-radius: var(--radius-md);
		border: 1px solid var(--border-color);
		box-shadow: var(--shadow-lg);
		background: color-mix(in srgb, var(--color-surface), transparent 8%);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
		gap: var(--space-md);
	}

	.shell-footer-segment {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
	}

	.shell-footer-copy {
		color: var(--color-text-muted);
		white-space: nowrap;
		flex-shrink: 0;
	}

	.shell-footer-metrics {
		flex: 1 1 auto;
		justify-content: center;
	}

	.shell-footer-metric {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2xs);
	}
	.shell-footer-metric-label {
		color: var(--color-text-subtle);
		text-transform: uppercase;
		font-size: calc(var(--font-size-2xs) * 0.85);
	}
	.shell-footer-metric-value {
		color: var(--color-text);
		font-variant-numeric: tabular-nums;
	}

	.shell-footer-controls {
		flex-shrink: 0;
	}

	.shell-footer-dot {
		opacity: 0.25;
		color: var(--color-text-subtle);
		flex-shrink: 0;
	}

	.shell-footer-status {
		display: inline-flex;
		align-items: center;
		gap: var(--space-xs);
		color: var(--color-success);
	}
	.shell-footer-status-dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: var(--color-success);
		box-shadow: 0 0 6px var(--color-success);
		animation: status-pulse 2s cubic-bezier(0.25,0.46,0.45,0.94) infinite;
	}
	.shell-footer-status-label { display: none; }

	.shell-footer-cmd {
		display: flex;
		align-items: center;
		gap: var(--space-xs);
		background: transparent;
		border: none;
		padding: 0;
		cursor: pointer;
		color: var(--color-text-subtle);
		font-family: var(--font-mono);
		font-size: var(--font-size-2xs);
		transition: color var(--duration-fast) cubic-bezier(0,0,0.2,1);
	}
	.shell-footer-cmd:hover { color: var(--color-text); }
	.shell-footer-kbd {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-width: 1.6em;
		height: 1.6em;
		padding: 0 var(--space-xs);
		font-family: var(--font-mono);
		font-size: var(--font-size-2xs);
		font-weight: 500;
		color: var(--color-text-muted);
		background: var(--color-surface);
		border: 1px solid var(--border-color);
		border-radius: var(--radius-sm);
		transition: all var(--duration-fast) cubic-bezier(0.34,1.56,0.64,1);
	}
	.shell-footer-cmd:hover .shell-footer-kbd {
		background: var(--color-highlight);
		color: #fff;
		border-color: var(--color-highlight);
	}
	.shell-footer-cmd-label { display: none; }

	.shell-footer-switchers {
		display: flex;
		align-items: center;
		gap: var(--space-xs);
		flex-shrink: 0;
	}

	@keyframes status-pulse {
		0%, 100% { opacity: 1; }
		50% { opacity: 0.5; }
	}

	@media (min-width: 768px) {
		.shell-footer-cmd-label { display: inline; }
		.shell-footer-status-label { display: inline; }
	}
	@media (max-width: 767px) {
		.shell-footer {
			flex-wrap: wrap;
			gap: var(--space-xs);
			justify-content: center;
			padding: var(--space-xs) var(--space-sm);
			font-size: calc(var(--font-size-2xs) * 0.9);
		}
		.shell-footer-copy { font-size: calc(var(--font-size-2xs) * 0.85); }
		.shell-footer-metrics { flex: 0 0 auto; }
		.shell-footer-segment { gap: var(--space-xs); }
	}
	@media (max-width: 400px) {
		.shell-footer-copy { display: none; }
	}
</style>
