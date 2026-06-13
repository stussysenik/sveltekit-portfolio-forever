<script lang="ts">
	import { siteConfig, socialLinks } from '$lib/data/content';
	import { layoutConfig } from '$lib/data/layout-config';

	let { currentPath = '' } = $props();

	interface NavItem {
		href: string;
		label: string;
		children?: { href: string; label: string }[];
	}

	// photos + books are grouped under likes (intended IA). /gifts is hidden
	// from the nav by default (layoutConfig.showGifts) — route still resolves.
	const nav: NavItem[] = [
		{ href: '/process', label: 'process' },
		{ href: '/works', label: 'works' },
		{ href: '/talks', label: 'talks' },
		{ href: '/blog', label: 'blog' },
		{
			href: '/likes',
			label: 'likes',
			children: [
				{ href: '/photography', label: 'photos' },
				{ href: '/books', label: 'books' }
			]
		},
		{ href: '/now', label: 'now' },
		{ href: '/cv', label: 'cv' },
		...(layoutConfig.showGifts ? [{ href: '/gifts', label: 'gifts' }] : []),
		{ href: '/terminal', label: 'terminal' }
	];

	let socialExpanded = $state(false);
	let likesExpanded = $state(false);
	// Viewport coords for the likes dropdown — rendered fixed so it escapes the
	// nav strip's overflow clipping.
	let dropPos = $state({ top: 0, left: 0 });

	function toggleSocial() {
		socialExpanded = !socialExpanded;
	}

	function toggleLikes(e: MouseEvent) {
		likesExpanded = !likesExpanded;
		if (likesExpanded) {
			// Anchor under the WHOLE "likes ▾" group (not the caret), so the
			// children visually hang beneath their parent — unambiguous IA.
			const group =
				(e.currentTarget as HTMLElement).closest('.shell-nav-group') ??
				(e.currentTarget as HTMLElement);
			const r = group.getBoundingClientRect();
			dropPos = { top: r.bottom + 6, left: r.left };
		}
	}

	function isActive(href: string): boolean {
		if (href === '/') return currentPath === '/';
		return currentPath.startsWith(href);
	}
</script>

<header class="shell-header">
	<div class="shell-header-inner">
		<a href="/" class="shell-brand" class:active={currentPath === '/'}>
			{siteConfig.name}
		</a>

		<div class="shell-nav-wrap">
			<nav class="shell-nav" aria-label="Main">
				{#each nav as item}
					{#if item.children}
						<span class="shell-nav-group">
							<a href={item.href} class="shell-nav-link" class:active={isActive(item.href)}>
								{item.label}
							</a>
							<button
								type="button"
								class="shell-nav-caret"
								class:open={likesExpanded}
								aria-expanded={likesExpanded}
								aria-label={`${item.label} subpages`}
								onclick={toggleLikes}
							>
								▾
							</button>
						</span>
					{:else}
						<a href={item.href} class="shell-nav-link" class:active={isActive(item.href)}>
							{item.label}
						</a>
					{/if}
				{/each}
			</nav>

			{#each nav as item}
				{#if item.children && likesExpanded}
					<nav
						class="shell-likes-drop"
						style="top:{dropPos.top}px; left:{dropPos.left}px"
						aria-label={item.label}
					>
						{#each item.children as child}
							<a
								href={child.href}
								class="shell-social-link"
								class:active={isActive(child.href)}
								onclick={() => (likesExpanded = false)}
							>
								{child.label}
							</a>
						{/each}
					</nav>
				{/if}
			{/each}

			<button onclick={toggleSocial} aria-expanded={socialExpanded} aria-label="Social links" class="shell-social-toggle">
				{socialExpanded ? '×' : '@'}
			</button>

			{#if socialExpanded}
				<nav class="shell-social-drop" aria-label="Social">
					{#each socialLinks as link}
						<a href={link.url} target="_blank" rel="noopener" class="shell-social-link">{link.label}</a>
					{/each}
				</nav>
			{/if}
		</div>
	</div>
</header>

<style>
	.shell-header {
		position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
		background: color-mix(in srgb, var(--color-bg), transparent 15%);
		backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
		border-bottom: 1px solid color-mix(in srgb, var(--border-color), transparent 50%);
	}
	.shell-header-inner {
		display: flex; align-items: center; justify-content: space-between;
		max-width: var(--container-max); margin: 0 auto;
		padding: var(--space-sm) var(--container-padding);
	}
	.shell-brand {
		font-family: var(--font-sans); font-size: var(--font-size-base);
		font-weight: 500; letter-spacing: var(--letter-spacing-tight);
		color: var(--color-text); text-decoration: none; flex-shrink: 0;
		margin-right: var(--space-md);
	}
	.shell-brand:hover, .shell-brand.active { color: var(--color-highlight); }

	.shell-nav-wrap {
		display: flex; align-items: center; gap: var(--space-sm);
		position: relative; flex: 1 1 auto; justify-content: flex-end;
		min-width: 0;
	}
	.shell-nav {
		display: flex; flex-wrap: nowrap; overflow-x: auto; overflow-y: hidden;
		gap: 0; -webkit-overflow-scrolling: touch; scrollbar-width: none;
		scroll-snap-type: x mandatory;
		mask-image: linear-gradient(to right, transparent 0%, black 3%, black 97%, transparent 100%);
		-webkit-mask-image: linear-gradient(to right, transparent 0%, black 3%, black 97%, transparent 100%);
	}
	.shell-nav::-webkit-scrollbar { display: none; }

	.shell-nav-link {
		font-family: var(--font-mono); font-size: var(--font-size-xs);
		font-weight: 500; color: var(--color-text-secondary);
		text-transform: lowercase; text-decoration: none;
		padding: var(--space-xs) var(--space-xs); position: relative;
		transition: color 80ms linear;
		white-space: nowrap; flex-shrink: 0;
	}
	.shell-nav-link::after {
		content: ''; position: absolute; bottom: 0;
		left: var(--space-xs); right: var(--space-xs); height: 1px;
		background: var(--color-highlight); transform: scaleX(0);
		transform-origin: right;
		transition: transform 120ms linear;
	}
	.shell-nav-link:hover, .shell-nav-link.active { color: var(--color-text); }
	.shell-nav-link:hover::after, .shell-nav-link.active::after {
		transform: scaleX(1); transform-origin: left;
	}

	/* "likes ▾" is ONE unit: label + caret sit flush, and the children
	   dropdown hangs directly beneath the unit (anchored in toggleLikes),
	   so the hierarchy reads parent-over-children, never "arrow on the side". */
	.shell-nav-group {
		display: inline-flex; align-items: center; gap: 0; flex-shrink: 0;
	}
	.shell-nav-group .shell-nav-link { padding-right: 1px; }
	.shell-nav-caret {
		display: flex; align-items: center; justify-content: center;
		background: transparent; border: none; cursor: pointer;
		font-family: var(--font-mono); font-size: var(--font-size-2xs);
		line-height: 1; color: var(--color-text-subtle);
		padding: var(--space-2xs) var(--space-2xs) var(--space-2xs) 0; flex-shrink: 0;
		transition: transform 120ms linear, color 80ms linear;
	}
	.shell-nav-caret:hover { color: var(--color-text); }
	.shell-nav-caret.open { transform: rotate(180deg); color: var(--color-highlight); }

	.shell-likes-drop {
		display: flex; flex-direction: column; position: fixed;
		padding: var(--space-xs); z-index: 1100;
		border-radius: var(--radius-sm);
		background: var(--color-bg); border: 1px solid var(--border-color);
		box-shadow: var(--shadow-md); gap: 1px; min-width: 120px;
	}
	.shell-likes-drop .active { color: var(--color-highlight); }
	/* Child entries carry a hanging-indent tick so they read as children
	   OF likes, not as adjacent top-level pages. */
	.shell-likes-drop .shell-social-link::before {
		content: '└ ';
		color: var(--color-text-subtle);
	}

	.shell-social-toggle {
		display: flex; align-items: center; justify-content: center;
		width: 22px; height: 22px; flex-shrink: 0;
		font-family: var(--font-mono); font-size: var(--font-size-xs);
		font-weight: 600; color: var(--color-text-secondary);
		background: transparent; border: 1px solid var(--border-color-strong);
		border-radius: var(--radius-sm); cursor: pointer;
		transition: all 100ms linear;
	}
	.shell-social-toggle:hover, .shell-social-toggle[aria-expanded="true"] {
		color: var(--color-highlight); border-color: var(--color-highlight);
	}

	.shell-social-drop {
		display: flex; flex-direction: column; position: absolute;
		top: calc(100% + var(--space-xs)); right: 0; padding: var(--space-xs);
		z-index: 200; border-radius: var(--radius-sm);
		background: var(--color-bg); border: 1px solid var(--border-color);
		box-shadow: var(--shadow-md); gap: 1px; min-width: 140px;
	}
	.shell-social-link {
		display: block; width: 100%;
		font-family: var(--font-mono); font-size: var(--font-size-xs);
		font-weight: 500; color: var(--color-text-muted);
		padding: var(--space-xs) var(--space-sm); border-radius: var(--radius-xs);
		transition: all 100ms linear; text-decoration: none; white-space: nowrap;
	}
	.shell-social-link:hover { background: var(--color-bg-alt); color: var(--color-highlight); }

	@media (min-width: 768px) {
		.shell-brand { font-size: var(--font-size-lg); }
		.shell-nav-wrap { gap: var(--space-lg); }
		.shell-nav-link { font-size: var(--font-size-sm); padding: var(--space-xs) var(--space-sm); }
		.shell-nav-link::after { left: var(--space-sm); right: var(--space-sm); }
	}
	@media (max-width: 380px) {
		.shell-nav-link { font-size: var(--font-size-2xs); padding: var(--space-2xs) var(--space-xs); }
	}
</style>
