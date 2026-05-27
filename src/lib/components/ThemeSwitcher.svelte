<script lang="ts">
	import { onMount } from 'svelte';
	import { useMachine } from '@xstate/svelte';
	import { text, label } from '$lib/styles/typography';
	import { themeMachine, type Theme } from '$lib/machines';

	const themes: { id: Theme; label: string; icon: string; description: string }[] = [
		{ id: 'accessible', label: 'Accessible', icon: '◎', description: 'High contrast WCAG AAA' },
		{ id: 'minimal', label: 'Minimal', icon: '○', description: 'Clean and refined' },
		{ id: 'terminal', label: 'Terminal', icon: '▣', description: 'Developer dark mode' },
	];

	let isOpen = $state(false);
	let currentTheme = $state<Theme>('minimal');
	let snapshot = $state<any>(null);
	let send = $state<any>(null);
	let mounted = $state(false);

	onMount(() => {
		mounted = true;
		const saved = localStorage.getItem('theme') as Theme | null;
		if (saved && ['minimal', 'terminal', 'accessible'].includes(saved)) {
			currentTheme = saved;
		}
		const machine = useMachine(themeMachine);
		snapshot = machine.snapshot;
		send = machine.send;
	});
</script>

<div class="relative inline-flex">
	<button
		onclick={() => isOpen = !isOpen}
		class="bg-transparent border-none cursor-pointer {label({ size: '2xs', color: 'subtle' })} hover:text-text transition-colors px-0.5"
		aria-label="Switch theme"
	>
		{themes.find(t => mounted ? (snapshot?.context?.theme === t.id) : (t.id === currentTheme))?.icon || '○'}
	</button>
	{#if isOpen}
		<!-- svelte-ignore a11y_click_events_have_key_events -->
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div class="fixed inset-0 z-10" role="presentation" onclick={() => isOpen = false}></div>
		<div class="absolute bottom-full right-0 mb-1 bg-bg border border-color rounded-md p-1 shadow-lg z-20 min-w-[160px]">
			{#each themes as theme}
				<button
					onclick={() => { if (mounted && send) { send({ type: 'SET_THEME', theme: theme.id }); } else { currentTheme = theme.id; document.documentElement.setAttribute('data-theme', theme.id); localStorage.setItem('theme', theme.id); } isOpen = false; }}
					class="flex items-center gap-2 w-full px-2 py-1.5 text-left rounded-sm transition-colors hover:bg-surface {text({ size: 'xs', family: 'mono' })}"
					class:font-700={mounted ? snapshot?.context?.theme === theme.id : currentTheme === theme.id}
					class:text-accent={mounted ? snapshot?.context?.theme === theme.id : currentTheme === theme.id}
				>
					<span>{theme.icon}</span>
					<span class="flex flex-col">
						<span>{theme.label}</span>
						<span class="{label({ size: '2xs', color: 'subtle' })}">{theme.description}</span>
					</span>
				</button>
			{/each}
		</div>
	{/if}
</div>
