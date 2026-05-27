<script lang="ts">
	import { onMount } from 'svelte';
	import { useMachine } from '@xstate/svelte';
	import { text, label } from '$lib/styles/typography';
	import { fontMachine, type Font } from '$lib/machines';

	const fonts: { id: Font; name: string; category: string; preview: string }[] = [
		{ id: 'inter', name: 'Inter', category: 'Sans-serif', preview: 'The quick brown fox' },
		{ id: 'crimson', name: 'Crimson Pro', category: 'Serif', preview: 'The quick brown fox' },
		{ id: 'jetbrains', name: 'JetBrains Mono', category: 'Monospace', preview: 'The quick brown fox' },
		{ id: 'fira', name: 'Fira Code', category: 'Monospace', preview: 'The quick brown fox' },
		{ id: 'space', name: 'Space Grotesk', category: 'Display', preview: 'The quick brown fox' },
	];

	let isOpen = $state(false);
	let currentFont = $state<Font>('inter');
	let snapshot = $state<any>(null);
	let send = $state<any>(null);
	let mounted = $state(false);

	onMount(() => {
		mounted = true;
		const saved = localStorage.getItem('preferred-font') as Font | null;
		if (saved && ['inter', 'crimson', 'jetbrains', 'fira', 'space'].includes(saved)) {
			currentFont = saved;
		}
		const machine = useMachine(fontMachine);
		snapshot = machine.snapshot;
		send = machine.send;
	});
</script>

<div class="relative inline-flex">
	<button
		onclick={() => isOpen = !isOpen}
		class="bg-transparent border-none cursor-pointer {label({ size: '2xs', color: 'subtle' })} hover:text-text transition-colors px-0.5"
		aria-label="Switch font"
	>
		{mounted ? snapshot?.context?.font : currentFont}
	</button>
	{#if isOpen}
		<!-- svelte-ignore a11y_click_events_have_key_events -->
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div class="fixed inset-0 z-10" role="presentation" onclick={() => isOpen = false}></div>
		<div class="absolute bottom-full right-0 mb-1 bg-bg border border-color rounded-md p-1 shadow-lg z-20 min-w-[160px]">
			{#each fonts as font}
				<button
					onclick={() => { if (mounted && send) { send({ type: 'SET_FONT', font: font.id }); } else { currentFont = font.id; document.documentElement.setAttribute('data-font', font.id); localStorage.setItem('preferred-font', font.id); } isOpen = false; }}
					class="flex items-center gap-2 w-full px-2 py-1.5 text-left rounded-sm transition-colors hover:bg-surface {text({ size: 'xs' })}"
					class:font-700={mounted ? snapshot?.context?.font === font.id : currentFont === font.id}
					class:text-accent={mounted ? snapshot?.context?.font === font.id : currentFont === font.id}
				>
					<span class="flex flex-col">
						<span>{font.name}</span>
						<span class="{label({ size: '2xs', color: 'subtle' })}">{font.category}</span>
					</span>
				</button>
			{/each}
		</div>
	{/if}
</div>
