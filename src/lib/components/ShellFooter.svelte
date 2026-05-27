<script lang="ts">
	import { profile } from '$lib/data/content';
	import ThemeSwitcher from './ThemeSwitcher.svelte';
	import FontSwitcher from './FontSwitcher.svelte';

	let { currentPath = '' } = $props();

	let time = $state('');
	let scrollRatio = $state(0);

	$effect(() => {
		const tick = () => {
			const now = new Date();
			try {
				const h = now.toLocaleString('en-US', { timeZone: 'Europe/Prague', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
				time = h;
			} catch { time = '--:--:--'; }
		};
		tick();
		const i = setInterval(tick, 250);
		return () => clearInterval(i);
	});

	$effect(() => {
		const tick = () => {
			const max = document.documentElement.scrollHeight - window.innerHeight;
			scrollRatio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
		};
		window.addEventListener('scroll', tick, { passive: true });
		return () => window.removeEventListener('scroll', tick);
	});

	function goToTop() {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}
</script>

<footer class="shell-footer">
	<div class="shell-footer-left">
		<span class="shell-footer-love">Made with 💙 in Bedstuy</span>
		<span class="shell-footer-path">{currentPath || '/'}</span>
	</div>

	<div class="shell-footer-right">
		<button onclick={goToTop} aria-label="Back to top" class="shell-footer-top">
			<span class="shell-footer-top-arrow">↑</span>
			<span class="shell-footer-top-pct">{Math.round(scrollRatio * 100)}%</span>
		</button>

		<span class="shell-footer-clock">{time}</span>

		{#if profile.available}
			<span class="shell-footer-status">
				<span class="shell-footer-status-dot"></span>
				<span class="shell-footer-status-label">available</span>
			</span>
		{/if}

		<div class="shell-footer-switchers">
			<ThemeSwitcher />
			<FontSwitcher />
		</div>
	</div>
</footer>

<style>
	.shell-footer {
		position: fixed; bottom: var(--space-sm); left: var(--space-sm); right: var(--space-sm);
		display: flex; justify-content: space-between; align-items: center;
		padding: var(--space-sm) var(--space-md);
		font-family: var(--font-mono); font-size: var(--font-size-2xs);
		line-height: 1.3;
		z-index: 100; border-radius: var(--radius-sm);
		border: 1px solid var(--border-color);
		background: color-mix(in srgb, var(--color-surface), transparent 8%);
		backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
		box-shadow: var(--shadow-sm);
		gap: var(--space-md);
	}
	.shell-footer-left {
		display: flex; align-items: center; gap: var(--space-sm);
		color: var(--color-text-muted); flex-shrink: 1; min-width: 0;
	}
	.shell-footer-love {
		color: var(--color-text-secondary); white-space: nowrap;
	}
	.shell-footer-path {
		color: var(--color-text-muted); flex-shrink: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
	}

	.shell-footer-right {
		display: flex; align-items: center; gap: var(--space-sm);
		flex-shrink: 0;
	}

	.shell-footer-top {
		display: flex; align-items: center; gap: var(--space-2xs);
		background: transparent; border: none; padding: 0;
		cursor: pointer; font-family: var(--font-mono);
		font-size: var(--font-size-2xs); color: var(--color-text-subtle);
		transition: color 100ms linear;
	}
	.shell-footer-top:hover { color: var(--color-highlight); }
	.shell-footer-top-arrow { line-height: 1; }
	.shell-footer-top-pct { font-variant-numeric: tabular-nums; opacity: 0.5; }

	.shell-footer-clock {
		color: var(--color-text-muted); font-variant-numeric: tabular-nums;
	}

	.shell-footer-status {
		display: inline-flex; align-items: center; gap: var(--space-xs);
		color: var(--color-success);
	}
	.shell-footer-status-dot {
		width: 5px; height: 5px; border-radius: 50%;
		background: var(--color-success);
		box-shadow: 0 0 5px var(--color-success);
		animation: status-pulse 2s cubic-bezier(0.25,0.46,0.45,0.94) infinite;
	}
	.shell-footer-status-label { display: none; }

	.shell-footer-switchers {
		display: flex; align-items: center; gap: var(--space-sm); flex-shrink: 0;
	}

	@keyframes status-pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }

	@media (min-width: 768px) {
		.shell-footer-status-label { display: inline; }
		.shell-footer-left { gap: var(--space-sm); }
	}
	@media (max-width: 767px) {
		.shell-footer {
			flex-wrap: wrap; gap: var(--space-xs); justify-content: center;
			padding: var(--space-xs) var(--space-sm);
		}
		.shell-footer-love { font-size: calc(var(--font-size-2xs) * 0.85); }
	}
	@media (max-width: 400px) {
		.shell-footer-love { display: none; }
	}
</style>
