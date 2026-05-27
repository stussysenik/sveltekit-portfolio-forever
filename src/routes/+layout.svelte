<script lang="ts">
	import 'uno.css';
	import '../app.css';
	import { page } from '$app/stores';
	import { afterNavigate } from '$app/navigation';
	import { siteConfig, socialLinks, profile } from '$lib/data/content';
	import { layoutConfig } from '$lib/data/layout-config';
	import CommandPalette from '$lib/components/CommandPalette.svelte';
	import ThemeSwitcher from '$lib/components/ThemeSwitcher.svelte';
	import FontSwitcher from '$lib/components/FontSwitcher.svelte';
	import Elevator from '$lib/components/Elevator.svelte';
	import { overlapDetector } from '$lib/utils/overlap-detector';

	let { children } = $props();

	const mainNav = [
		{ href: '/process', label: 'process' },
		{ href: '/works', label: 'works' },
		{ href: '/now', label: 'now' },
		{ href: '/talks', label: 'talks' },
		{ href: '/likes', label: 'likes' },
		{ href: '/blog', label: 'blog' },
		{ href: '/gifts', label: 'gifts' },
		{ href: '/cv', label: 'cv' },
		{ href: '/terminal', label: 'terminal' },
		{ href: '/markdown', label: 'markdown' },
	];

	let currentPath = $state('');
	let socialExpanded = $state(false);
	let pragueTime = $state('');

	$effect(() => {
		currentPath = $page.url.pathname;
	});

	afterNavigate(() => {
		document.documentElement.scrollTop = 0;
	});

	function toggleSocial() {
		socialExpanded = !socialExpanded;
	}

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

	$effect(() => {
		const updateTime = () => {
			const now = new Date();
			const options: Intl.DateTimeFormatOptions = {
				timeZone: 'Europe/Prague',
				hour: '2-digit',
				minute: '2-digit',
				second: '2-digit',
				weekday: 'short',
				month: 'short',
				day: 'numeric'
			};
			try {
				const formatter = new Intl.DateTimeFormat('en-US', {
					...options,
					hour12: false
				});
				pragueTime = formatter.format(now).replace(/,/g, ' ·').toUpperCase() + ' PRAGUE';
			} catch {
				pragueTime = 'TIME ONLINE';
			}
		};
		updateTime();
		const interval = setInterval(updateTime, 1000);
		return () => clearInterval(interval);
	});
</script>

<svelte:window onkeydown={handleGlobalKeydown} />
<svelte:body class:scroll-lock={currentPath === '/process'} />

<svelte:head>
	<title>{siteConfig.title}</title>
	<meta name="viewport" content="width=device-width, initial-scale=1" />
</svelte:head>

<CommandPalette />

<!-- Fixed top frame -->
<div class="fixed top-0 left-0 right-0 z-1000" style="background:color-mix(in srgb, var(--color-bg), transparent 15%);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid color-mix(in srgb, var(--border-color), transparent 50%)">
	<div class="flex items-center justify-between" style="max-width:var(--container-max);margin:0 auto;padding:var(--space-sm) var(--container-padding)">
		<a href="/" class="font-sans text-base md:text-lg font-450 tracking-tight text-text no-underline">{siteConfig.name}</a>
		<div class="flex items-center gap-sm md:gap-lg relative">
			<nav class="flex nowrap gap-0 md:gap-sm" aria-label="Main">
				{#each mainNav as item}
					<a
						href={item.href}
						class="nav-link"
						class:active={currentPath === item.href || (item.href !== '/' && currentPath.startsWith(item.href))}
					>
						{item.label}
					</a>
				{/each}
			</nav>
			<button
				onclick={toggleSocial}
				aria-expanded={socialExpanded}
				aria-label="Toggle social links"
				class="flex items-center justify-center w-6 h-6 font-mono text-xs font-semibold text-text bg-transparent border border-text-muted rounded-sm cursor-pointer flex-shrink-0 transition-all hover:text-accent hover:border-accent"
			>
				{socialExpanded ? '×' : '@'}
			</button>
			{#if socialExpanded}
				<nav class="flex flex-col absolute top-full right-0 mt-xs bg-bg border border-color rounded-md p-xs z-200 shadow-lg gap-0.5 min-w-[140px]" aria-label="Social">
					{#each socialLinks as link}
						<a href={link.url} target="_blank" rel="noopener" data-brand={link.label} class="block w-full font-mono text-xs font-medium text-text-muted px-sm py-xs rounded-sm transition-all hover:bg-surface hover:text-accent whitespace-nowrap">{link.label}</a>
					{/each}
				</nav>
			{/if}
		</div>
	</div>
</div>

<main style="padding-top:var(--space-4xl);padding-bottom:100px;min-height:100vh">
	{@render children()}
</main>

<Elevator showAfter={600} />

<!-- Terminal status bar footer -->
<footer class="fixed bottom-sm left-sm right-sm flex justify-between items-center px-md py-sm font-mono text-2xs z-100" style="border-radius:var(--radius-md);border:1px solid var(--border-color);box-shadow:var(--shadow-lg);background:color-mix(in srgb, var(--color-surface), transparent 10%);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)">
	<div class="flex items-center gap-sm text-text-subtle">
		<span>STÜSSY SENIK @2026</span>
		<span class="opacity-40">·</span>
		<span class="text-text-muted">{currentPath}</span>
	</div>
	<div class="flex items-center gap-sm">
		<button
			onclick={() => window.dispatchEvent(new KeyboardEvent('keydown', { key: '?' }))}
			class="bg-transparent border-none p-0 cursor-pointer flex items-center"
		>
			<span class="flex items-center gap-xs text-text-subtle font-mono text-2xs hover:text-text transition-colors">
				<kbd class="inline-flex items-center justify-center min-w-[1.6em] h-[1.6em] px-xs font-mono text-2xs font-medium text-text-muted bg-surface border border-color rounded-sm transition-all hover:bg-accent hover:text-white hover:border-accent">/</kbd>
				<span class="hidden md:inline">for CMDs</span>
			</span>
		</button>
		{#if profile.available}
			<span class="opacity-40">·</span>
			<span class="inline-flex items-center gap-xs text-success">
				<span class="w-1.5 h-1.5 rounded-full" style="background:var(--color-success);box-shadow:0 0 6px var(--color-success)"></span>
				<span class="hidden md:inline">available</span>
			</span>
		{/if}
		<span class="opacity-40">·</span>
		<div class="flex items-center gap-xs flex-shrink-0">
			<ThemeSwitcher />
			<FontSwitcher />
		</div>
		<span class="opacity-40">·</span>
		<span class="hidden md:inline text-text-subtle">{pragueTime}</span>
	</div>
</footer>

<style>
	.nav-link {
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-medium);
		color: var(--color-text-secondary);
		text-transform: lowercase;
		padding: var(--space-xs) var(--space-xs);
		position: relative;
		text-decoration: none;
		transition: color var(--duration-fast) var(--easing);
	}
	.nav-link::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: var(--space-xs);
		right: var(--space-xs);
		height: 2px;
		background: var(--color-electric-green);
		transform: scaleX(0);
		transform-origin: right;
		transition: transform var(--duration-fast) var(--easing);
	}
	.nav-link:hover, .nav-link.active {
		color: var(--color-text);
	}
	.nav-link:hover::after, .nav-link.active::after {
		transform: scaleX(1);
		transform-origin: left;
	}
	@media (min-width: 768px) {
		.nav-link {
			font-size: var(--font-size-sm);
			padding: var(--space-xs) var(--space-sm);
		}
		.nav-link::after {
			left: var(--space-sm);
			right: var(--space-sm);
		}
	}
	@media (max-width: 380px) {
		.nav-link { font-size: var(--font-size-2xs); padding: var(--space-2xs) var(--space-xs); }
	}
	@media (max-width: 767px) {
		footer { flex-wrap: wrap; gap: var(--space-xs); justify-content: center; padding: var(--space-xs) var(--space-sm); }
	}
</style>
