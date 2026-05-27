<script lang="ts">
	import { onMount } from 'svelte';
	import { useMachine } from '@xstate/svelte';
	import { themeMachine, type Theme } from '$lib/machines';

	let isOpen = $state(false);
	let snapshot = $state<any>(null);
	let send = $state<any>(null);
	let mounted = $state(false);

	onMount(() => {
		mounted = true;
		const m = useMachine(themeMachine);
		snapshot = m.snapshot;
		send = m.send;
	});

	function setTheme(t: Theme) {
		if (mounted && send) send({ type: 'SET_THEME', theme: t });
		else { document.documentElement.setAttribute('data-theme', t); localStorage.setItem('theme', t); }
		isOpen = false;
	}
</script>

<div class="relative inline-flex">
	<button
		onclick={() => isOpen = !isOpen}
		class="switcher-btn"
		aria-label="Switch theme"
	>
		{mounted ? (snapshot?.context?.theme === 'terminal' ? '🌙' : '☀️') : '☀️'}
	</button>
	{#if isOpen}
		<div class="fixed inset-0 z-10" role="presentation" onclick={() => isOpen = false}></div>
		<div class="switcher-drop">
			<button
				onclick={() => setTheme('minimal')}
				class="switcher-item"
				class:active={mounted && snapshot?.context?.theme === 'minimal'}
			>
				<span>☀️</span>
				<span>Light</span>
			</button>
			<button
				onclick={() => setTheme('terminal')}
				class="switcher-item"
				class:active={mounted && snapshot?.context?.theme === 'terminal'}
			>
				<span>🌙</span>
				<span>Dark</span>
			</button>
		</div>
	{/if}
</div>

<style>
	.switcher-btn {
		background: transparent; border: none; cursor: pointer;
		font-size: var(--font-size-2xs); padding: 0 2px;
		line-height: 1; filter: grayscale(0.3);
		transition: filter 100ms linear;
	}
	.switcher-btn:hover { filter: grayscale(0); }
	.switcher-drop {
		position: absolute; bottom: calc(100% + 4px); right: 0;
		background: var(--color-bg); border: 1px solid var(--border-color);
		border-radius: var(--radius-sm); padding: var(--space-2xs);
		box-shadow: var(--shadow-md); z-index: 110; min-width: 90px;
		display: flex; flex-direction: column; gap: 1px;
	}
	.switcher-item {
		display: flex; align-items: center; gap: var(--space-xs);
		width: 100%; text-align: left; background: transparent; border: none;
		padding: var(--space-xs) var(--space-sm); border-radius: var(--radius-xs);
		font-family: var(--font-mono); font-size: var(--font-size-2xs);
		color: var(--color-text-muted); cursor: pointer;
		transition: all 100ms linear;
	}
	.switcher-item:hover { background: var(--color-bg-alt); }
	.switcher-item.active { color: var(--color-text); font-weight: 600; }
</style>
