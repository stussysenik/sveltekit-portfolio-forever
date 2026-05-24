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
	import { overlapDetector } from '$lib/utils/overlap-detector';

	let { children } = $props();

	const mainNav = [
		{ href: '/process', label: 'process' },
		{ href: '/works', label: 'works' },
		{ href: '/talks', label: 'talks' },
		{ href: '/likes', label: 'likes' },
		{ href: '/blog', label: 'blog' },
		{ href: '/gifts', label: 'gifts' },
		{ href: '/cv', label: 'cv' },
		{ href: '/terminal', label: 'terminal' },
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

<!-- WIP BANNER -->
{#if layoutConfig.showWipBanner && layoutConfig.wipBannerPosition !== 'hidden'}
	<div class:wip-banner--sticky={layoutConfig.wipBannerPosition === 'sticky'} class="flex justify-center items-center gap-xs px-md" style="padding:4px;background:#ff6b6b;color:#fff;font-family:Helvetica,sans-serif;font-size:11px;font-weight:bold;text-transform:uppercase;letter-spacing:0.05em;border-bottom:1px solid rgba(0,0,0,0.1);width:100%">
		<span style="font-variant-numeric:tabular-nums;font-weight:bold">
			{layoutConfig.wipBannerMessage}
			<span style="opacity:0.5"> · </span>
			{pragueTime}
		</span>
	</div>
{/if}

<!-- Fixed top frame -->
<div class="fixed top-0 left-0 right-0 z-1000" style="background:color-mix(in srgb, var(--color-bg), transparent 15%);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid color-mix(in srgb, var(--color-border-subtle), transparent 50%)">
	<div class="flex items-center justify-center gap-xl px-container" style="max-width:var(--container-max);margin:0 auto;padding:var(--space-sm) var(--container-padding);padding-bottom:0">
		<a href="/" class="font-sans text-base md:text-lg font-450 tracking-tight text-text no-underline">{siteConfig.name}</a>
		<div class="flex items-center gap-sm md:gap-lg relative">
			<nav class="flex nowrap gap-xs md:gap-lg" aria-label="Main">
				{#each mainNav as item}
					<a
						href={item.href}
						class="nav-link"
						class:active={currentPath === item.href || (item.href !== '/' && currentPath.startsWith(item.href))}
						style="font-size:var(--font-size-sm);font-weight:var(--font-weight-medium);color:var(--color-text-secondary);text-transform:lowercase;padding:var(--space-xs) 0;position:relative;text-shadow:0 0 8px var(--color-bg)"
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

<main class="main-content" style="padding-top:var(--space-3xl);padding-bottom:80px">
	{@render children()}
</main>

<!-- Terminal status bar footer -->
<footer class="fixed bottom-md left-md right-md flex justify-between items-center px-container py-sm font-mono text-2xs z-100" style="border-radius:var(--radius-md);border:1px solid var(--border-color);box-shadow:var(--shadow-lg);background:color-mix(in srgb, var(--color-surface), transparent 10%);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)">
	<div class="flex items-center gap-sm text-text-subtle">
		<span>Made with 💙 by STÜSSY SENIK @2026</span>
		<span style="opacity:0.5">·</span>
		<span style="color:var(--color-text-muted)">{currentPath}</span>
	</div>
	<div class="flex items-center gap-sm">
		<button
			onclick={() => window.dispatchEvent(new KeyboardEvent('keydown', { key: '?' }))}
			class="bg-transparent border-none p-0 cursor-pointer flex items-center"
		>
			<span class="flex items-center gap-xs text-text-subtle font-mono text-2xs hover:text-text">
				<kbd class="inline-flex items-center justify-center min-w-[1.6em] h-[1.6em] px-xs font-mono text-2xs font-medium text-text-muted bg-surface border border-color rounded-sm shadow-sm transition-all hover:bg-accent hover:text-white hover:border-accent">/</kbd>
				for CMDs
			</span>
		</button>
		{#if profile.available}
			<span style="opacity:0.5">·</span>
			<span class="inline-flex items-center gap-xs" style="color:var(--color-success)">
				<span class="relative w-1.5 h-1.5 bg-green-500 rounded-full" style="box-shadow:0 0 5px #00ff00"></span>
				available
			</span>
		{/if}
		<span style="opacity:0.5">·</span>
		<div class="flex items-center gap-xs flex-shrink-0">
			<ThemeSwitcher />
			<FontSwitcher />
		</div>
	</div>
</footer>

<style>
	.nav-link::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		height: 2px;
		background: var(--color-electric-green);
		transform: scaleX(0);
		transform-origin: right;
		transition: transform var(--duration-fast) var(--easing);
	}
	.nav-link:hover::after, .nav-link.active::after {
		transform: scaleX(1);
		transform-origin: left;
	}
	@media (max-width: 767px) {
		.nav-link { font-size: var(--font-size-xs); white-space: nowrap; }
	}
	@media (max-width: 380px) {
		.nav-link { font-size: var(--font-size-2xs); }
	}
	@media (max-width: 767px) {
		footer { flex-wrap: wrap; gap: var(--space-sm); justify-content: center; padding: var(--space-sm) var(--space-md); }
	}
</style>
