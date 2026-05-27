<script lang="ts">
	import 'uno.css';
	import '../app.css';
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { afterNavigate } from '$app/navigation';
	import { useMachine } from '@xstate/svelte';
	import { siteConfig, socialLinks, profile } from '$lib/data/content';
	import CommandPalette from '$lib/components/CommandPalette.svelte';
	import ShellHeader from '$lib/components/ShellHeader.svelte';
	import ShellFooter from '$lib/components/ShellFooter.svelte';
	import Elevator from '$lib/components/Elevator.svelte';
	import { highlightMachine } from '$lib/machines/highlight';
	import { overlapDetector } from '$lib/utils/overlap-detector';

	let { children } = $props();

	let currentPath = $state('');
	let mounted = $state(false);

	onMount(() => {
		mounted = true;
		useMachine(highlightMachine);
	});

	$effect(() => {
		currentPath = $page.url.pathname;
	});

	afterNavigate(() => {
		document.documentElement.scrollTop = 0;
	});

	function handleGlobalKeydown(e: KeyboardEvent) {
		if (typeof document === 'undefined') return;
		if (e.ctrlKey && e.shiftKey && e.altKey && e.code === 'KeyD') {
			e.preventDefault();
			overlapDetector.toggle();
			return;
		}
		const active = document.activeElement;
		if (
			active?.tagName === 'INPUT' ||
			active?.tagName === 'TEXTAREA' ||
			active?.getAttribute('contenteditable') === 'true'
		) {
			return;
		}
		if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
			e.preventDefault();
			window.dispatchEvent(new KeyboardEvent('keydown', { key: '?' }));
		}
	}
</script>

<svelte:window onkeydown={handleGlobalKeydown} />
<svelte:body class:scroll-lock={currentPath === '/process'} />

<svelte:head>
	<title>{siteConfig.title}</title>
	<meta name="viewport" content="width=device-width, initial-scale=1" />
</svelte:head>

<CommandPalette />

<ShellHeader {currentPath} />

<main class="shell-main">
	{@render children()}
</main>

<Elevator showAfter={600} />

<ShellFooter {currentPath} />

<style>
	.shell-main {
		padding-top: var(--space-4xl);
		padding-bottom: 100px;
		min-height: 100vh;
	}
</style>
