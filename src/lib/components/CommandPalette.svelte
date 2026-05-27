<script lang="ts">
	import { text, label } from '$lib/styles/typography';
	import { goto } from '$app/navigation';

	interface Command {
		keys: string;
		label: string;
		action: () => void;
		category: 'navigation' | 'action';
	}

	let isOpen = $state(false);
	let query = $state('');
	let selectedIndex = $state(0);
	let pressedKeys: string[] = [];
	let commandSequence = '';

	const commands: Command[] = [
		{ keys: 'g h', label: 'Go Home', action: () => goto('/'), category: 'navigation' },
		{ keys: 'g w', label: 'Go to Works', action: () => goto('/works'), category: 'navigation' },
		{ keys: 'g t', label: 'Go to Talks', action: () => goto('/talks'), category: 'navigation' },
		{ keys: 'g c', label: 'Go to CV', action: () => goto('/cv'), category: 'navigation' },
		{ keys: 'g b', label: 'Go to Blog', action: () => goto('/blog'), category: 'navigation' },
		{ keys: 'g p', label: 'Go to Process', action: () => goto('/process'), category: 'navigation' },
		{ keys: 'g g', label: 'Go to Gallery', action: () => goto('/gallery'), category: 'navigation' },
		{ keys: 'g l', label: 'Go to Likes', action: () => goto('/likes'), category: 'navigation' },
		{ keys: 'g o', label: 'Go to OS', action: () => goto('/os'), category: 'navigation' },
		{ keys: 'g x', label: 'Go to Terminal', action: () => goto('/terminal'), category: 'navigation' },
	];

	function open() { isOpen = true; query = ''; selectedIndex = 0; }
	function close() { isOpen = false; query = ''; }

	let inputEl = $state<HTMLInputElement | null>(null);

	$effect(() => {
		if (isOpen) {
			requestAnimationFrame(() => inputEl?.focus());
		}
	});

	$effect(() => {
		function handler(e: KeyboardEvent) {
			if (e.key === '?' && !e.metaKey && !e.ctrlKey) {
				e.preventDefault();
				isOpen ? close() : open();
				return;
			}
			if (e.key === 'Escape' && isOpen) {
				close();
				return;
			}
			if (isOpen) {
				if (e.key === 'ArrowDown') { e.preventDefault(); selectedIndex = Math.min(selectedIndex + 1, filtered.length - 1); return; }
				if (e.key === 'ArrowUp') { e.preventDefault(); selectedIndex = Math.max(selectedIndex - 1, 0); return; }
				if (e.key === 'Enter') { e.preventDefault(); if (filtered[selectedIndex]) { filtered[selectedIndex].action(); close(); } return; }
			}
		}
		window.addEventListener('keydown', handler);
		return () => window.removeEventListener('keydown', handler);
	});

	let filtered = $derived(
		commands.filter(c =>
			!query || c.label.toLowerCase().includes(query.toLowerCase()) || c.keys.includes(query)
		)
	);
</script>

{#if isOpen}
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div class="fixed inset-0 z-1001 bg-black/30" role="presentation" onclick={close}></div>
	<div class="fixed top-1/4 left-1/2 -translate-x-1/2 z-1002 w-full max-w-md bg-bg border border-color rounded-lg shadow-lg">
		<div class="p-4">
			<input
				type="text"
				bind:value={query}
				bind:this={inputEl}
				placeholder="Type a command..."
				class="w-full bg-bg-alt border border-color rounded-sm px-3 py-2 outline-none focus:border-accent {text({ size: 'sm', family: 'mono', color: 'text' })}"
			/>
		</div>
		{#if filtered.length > 0}
			<ul class="max-h-64 overflow-y-auto px-2 pb-2">
				{#each filtered as cmd, i}
					<li>
						<button
							onclick={() => { cmd.action(); close(); }}
							class="w-full flex items-center justify-between px-3 py-2 rounded-sm transition-colors {text({ size: 'sm' })}"
							class:bg-accent-subtle={i === selectedIndex}
							class:text-accent={i === selectedIndex}
						>
							<span>{cmd.label}</span>
							<span class="{label({ size: '2xs', color: 'subtle' })}">{cmd.keys}</span>
						</button>
					</li>
				{/each}
			</ul>
		{:else}
			<div class="px-6 pb-4 {text({ size: 'sm', color: 'muted' })}">No commands found</div>
		{/if}
	</div>
{/if}
