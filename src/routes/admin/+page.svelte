<script lang="ts">
	import { onMount } from 'svelte';
	import { useMachine } from '@xstate/svelte';
	import { cva } from 'class-variance-authority';
	import { highlightMachine, type HighlightColor } from '$lib/machines/highlight';
	import { heading, text, label } from '$lib/styles/typography';

	const colors: { id: HighlightColor; hex: string; label: string }[] = [
		{ id: 'blue', hex: '#2563EB', label: 'Accent Blue' },
		{ id: 'green', hex: '#44D62C', label: 'Electric Green' },
	];

	const btn = cva('font-mono text-sm font-500 px-lg py-sm rounded-sm border transition-all duration-fast cursor-pointer', {
		variants: {
			active: { true: '', false: '' },
			color: { blue: '', green: '' },
		},
		compoundVariants: [
			{ active: true, color: 'blue', class: 'bg-[#2563EB] text-white border-[#2563EB]' },
			{ active: false, color: 'blue', class: 'bg-transparent text-text-muted border-color hover:border-[#2563EB] hover:text-[#2563EB]' },
			{ active: true, color: 'green', class: 'bg-[#44D62C] text-black border-[#44D62C]' },
			{ active: false, color: 'green', class: 'bg-transparent text-text-muted border-color hover:border-[#44D62C] hover:text-[#44D62C]' },
		],
		defaultVariants: { active: false, color: 'blue' },
	});

	let snapshot = $state<any>(null);
	let sendFn = $state<any>(null);
	let mounted = $state(false);
	let current = $state<HighlightColor>('blue');
	let previewText = $state('');

	onMount(() => {
		mounted = true;
		const machine = useMachine(highlightMachine);
		snapshot = machine.snapshot;
		sendFn = machine.send;
		current = snapshot?.context?.color ?? 'blue';
		generatePreview();
	});

	function setColor(color: HighlightColor) {
		if (mounted && sendFn) {
			sendFn({ type: 'SET_HIGHLIGHT', color });
			current = color;
		}
	}

	function toggleColor() {
		if (mounted && sendFn) {
			sendFn({ type: 'TOGGLE' });
			current = snapshot?.context?.color ?? (current === 'blue' ? 'green' : 'blue');
		}
	}

	function generatePreview() {
		const chars = '.,-~:;=!*%#@ ';
		let result = '';
		for (let y = 0; y < 16; y++) {
			for (let x = 0; x < 60; x++) {
				result += chars[Math.floor(Math.random() * chars.length)];
			}
			if (y < 15) result += '\n';
		}
		previewText = result;
	}

	const activeColor = () => (mounted ? snapshot?.context?.color : current) ?? 'blue';

	$effect(() => {
		if (snapshot?.context?.color) current = snapshot.context.color;
	});
</script>

<svelte:head>
	<title>Admin — Highlight Color</title>
</svelte:head>

<div class="flex flex-col gap-2xl py-2xl" style="max-width:680px;margin:0 auto">
	<div class="flex items-baseline gap-sm pb-sm border-b border-color">
		<span class="text-accent text-sm">◆</span>
		<h1 class={heading({ level: 'page' })}>Admin</h1>
		<span class={label({ size: '2xs', color: 'subtle' })}>highlight control</span>
	</div>

	<section class="flex flex-col gap-lg">
		<div>
			<p class={text({ size: 'sm', color: 'secondary' })}>The highlight color controls accent elements globally — the ASCII donut, active nav underlines, and link highlights. Choose between the original blue or electric green.</p>
		</div>

		<div class="flex flex-col gap-md">
			<span class={label({ size: 'sm', color: 'secondary', upper: true })}>Active Highlight</span>
			<div class="flex items-center gap-lg">
				{#each colors as c}
					<button
						onclick={() => setColor(c.id)}
						class={btn({ active: activeColor() === c.id, color: c.id })}
					>
						{c.label}
					</button>
				{/each}
				<button
					onclick={toggleColor}
					class="font-mono text-sm font-500 px-lg py-sm rounded-sm border border-color bg-transparent text-text-muted cursor-pointer hover:border-accent hover:text-accent transition-all duration-fast"
				>
					Toggle
				</button>
			</div>
		</div>

		<div class="flex flex-col gap-sm">
			<span class={label({ size: 'sm', color: 'secondary', upper: true })}>Current Value</span>
			<div class="flex items-center gap-sm">
				<span class="inline-block w-4 h-4 rounded-full border border-color" style="background:{colors.find(c => c.id === activeColor())?.hex}"></span>
				<span class={text({ size: 'sm', family: 'mono', color: 'text' })}>
					{colors.find(c => c.id === activeColor())?.hex} — {colors.find(c => c.id === activeColor())?.label}
				</span>
			</div>
		</div>

		<div class="flex flex-col gap-sm mt-md">
			<span class={label({ size: 'sm', color: 'secondary', upper: true })}>Live Preview</span>
			<div class="border border-color rounded-md p-md bg-bg-alt overflow-hidden">
				<pre class="font-mono text-2xs" style="line-height:1;color:var(--color-highlight);white-space:pre;margin:0">{previewText}</pre>
			</div>
		</div>

		<div class="flex flex-col gap-sm mt-lg">
			<span class={label({ size: 'sm', color: 'secondary', upper: true })}>Persisted</span>
			<p class={text({ size: 'xs', family: 'mono', color: 'muted' })}>Color saved to localStorage as <code>highlight-color</code>. Survives refreshes and persists across all routes.</p>
		</div>
	</section>

	<div class="mt-2xl pt-md border-t border-color">
		<a href="/" class={text({ size: 'sm', family: 'mono', color: 'muted' })}>← back to site</a>
	</div>
</div>
