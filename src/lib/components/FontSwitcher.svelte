<script lang="ts">
	import { onMount } from 'svelte';
	import { useMachine } from '@xstate/svelte';
	import { fontMachine, type Font } from '$lib/machines';

	let isOpen = $state(false);
	let snapshot = $state<any>(null);
	let send = $state<any>(null);
	let mounted = $state(false);

	onMount(() => {
		mounted = true;
		const m = useMachine(fontMachine);
		snapshot = m.snapshot;
		send = m.send;
	});

	function setFont(f: Font) {
		if (mounted && send) send({ type: 'SET_FONT', font: f });
		else { document.documentElement.setAttribute('data-font', f); localStorage.setItem('preferred-font', f); }
		isOpen = false;
	}
</script>

<div class="relative inline-flex">
	<button
		onclick={() => isOpen = !isOpen}
		class="switcher-btn"
		aria-label="Switch font"
	>
		Aa
	</button>
	{#if isOpen}
		<div class="fixed inset-0 z-10" role="presentation" onclick={() => isOpen = false}></div>
		<div class="switcher-drop">
			<button
				onclick={() => setFont('inter')}
				class="switcher-item"
				class:active={mounted && snapshot?.context?.font === 'inter'}
			>
				<span>Inter</span>
			</button>
			<button
				onclick={() => setFont('jetbrains')}
				class="switcher-item"
				class:active={mounted && snapshot?.context?.font === 'jetbrains'}
			>
				<span>Mono</span>
			</button>
		</div>
	{/if}
</div>

<style>
	.switcher-btn {
		background: transparent; border: none; cursor: pointer;
		font-family: var(--font-mono); font-size: var(--font-size-2xs);
		font-weight: 500; color: var(--color-text-subtle); padding: 0 2px;
		transition: color 100ms linear;
	}
	.switcher-btn:hover { color: var(--color-text); }
	.switcher-drop {
		position: absolute; bottom: calc(100% + 4px); right: 0;
		background: var(--color-bg); border: 1px solid var(--border-color);
		border-radius: var(--radius-sm); padding: var(--space-2xs);
		box-shadow: var(--shadow-md); z-index: 110; min-width: 80px;
		display: flex; flex-direction: column; gap: 1px;
	}
	.switcher-item {
		width: 100%; text-align: left; background: transparent; border: none;
		padding: var(--space-xs) var(--space-sm); border-radius: var(--radius-xs);
		font-family: var(--font-mono); font-size: var(--font-size-2xs);
		color: var(--color-text-muted); cursor: pointer;
		transition: all 100ms linear;
	}
	.switcher-item:hover { background: var(--color-bg-alt); }
	.switcher-item.active { color: var(--color-text); font-weight: 600; }
</style>
