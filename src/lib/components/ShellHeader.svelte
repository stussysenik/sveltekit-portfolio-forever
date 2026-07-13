<script lang="ts">
	import { siteConfig, socialLinks } from '$lib/data/content';
	import { layoutConfig } from '$lib/data/layout-config';
	import { likesCollections } from '$lib/data/likes';

	let { currentPath = '' } = $props();

	interface NavItem {
		href: string;
		label: string;
		children?: { href: string; label: string }[];
		// Easy on/off toggle: flip to false to hide the item from the nav
		// without deleting it — the route still resolves and the data stays.
		show?: boolean;
	}

	// The likes children come from likesCollections — the SAME source the
	// /likes hub and the home #likes section render from — so the dropdown can
	// never list a different set than the page. /gifts is hidden from the nav
	// by default (layoutConfig.showGifts); the route still resolves.
	//
	// `show` is a simple per-item visibility switch. Right now only the parent
	// pages process / works / blog / cv are shown; everything else is hidden
	// (set `show: true` to bring it back). Items default to visible when `show`
	// is omitted.
	const nav: NavItem[] = [
		{ href: '/process', label: 'process', show: true },
		{ href: '/works', label: 'works', show: true },
		...(layoutConfig.showTalks ? [{ href: '/talks', label: 'talks', show: false }] : []),
		{ href: '/blog', label: 'blog', show: false },
		{
			href: '/likes',
			label: 'likes',
			show: false,
			children: likesCollections.map((c) => ({ href: c.href, label: c.label.toLowerCase() }))
		},
		{ href: '/now', label: 'now', show: false },
		{ href: '/cv', label: 'cv', show: true },
		...(layoutConfig.showGifts ? [{ href: '/gifts', label: 'gifts', show: false }] : []),
		{ href: '/terminal', label: 'terminal', show: false }
	].filter((item) => item.show !== false);

	let likesExpanded = $state(false);
	// Viewport coords for the likes dropdown — rendered fixed so it escapes the
	// nav strip's overflow clipping.
	let dropPos = $state({ top: 0, left: 0 });

	// Scroll-aware edge fades: the nav strip only masks an edge while content
	// is actually clipped behind it. A static always-on mask would shave the
	// first nav item's left edge on every page (it did — that was the blurry
	// "p" in process).
	let navEl = $state<HTMLElement>();
	let fadeStart = $state(false);
	let fadeEnd = $state(false);

	function updateFades() {
		if (!navEl) return;
		fadeStart = navEl.scrollLeft > 1;
		fadeEnd = navEl.scrollLeft + navEl.clientWidth < navEl.scrollWidth - 1;
	}

	$effect(() => {
		updateFades();
		const ro = new ResizeObserver(updateFades);
		if (navEl) ro.observe(navEl);
		return () => ro.disconnect();
	});

	function toggleLikes(e: MouseEvent) {
		likesExpanded = !likesExpanded;
		// Tactile confirmation where the platform offers it (Android Chrome);
		// silently a no-op everywhere else.
		navigator.vibrate?.(10);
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

<header class="shell-header" style="top: var(--wip-banner-height, 0px);">
	<div class="shell-header-inner">
		<a href="/" class="shell-brand" class:active={currentPath === '/'}>
			{siteConfig.name}
		</a>

		<div class="shell-nav-wrap">
			<nav
				class="shell-nav"
				class:fade-start={fadeStart}
				class:fade-end={fadeEnd}
				aria-label="Main"
				bind:this={navEl}
				onscroll={updateFades}
			>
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
								<span class="shell-nav-caret-glyph" aria-hidden="true">▾</span>
							</button>
						</span>
					{:else}
						<a
							href={item.href}
							class="shell-nav-link"
							class:active={isActive(item.href)}
						>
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

			<div class="shell-social-actions" aria-label="Social links">
				{#each socialLinks.filter(l => l.label.toLowerCase() === 'github') as link}
					<a href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.label} title={link.label} class="shell-social-icon-btn">
						<svg viewBox="0 0 24 24" width="1.1em" height="1.1em" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
					</a>
				{/each}
			</div>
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
		/* Edge fades exist only while content is clipped on that side (classes
		   set from scroll position). At 0px the ramp collapses and the strip is
		   pixel-crisp — no permanently shaved first letter. Registered via
		   @property in app.css so the ramps ease in instead of popping. */
		--nav-fade-start: 0px;
		--nav-fade-end: 0px;
		mask-image: linear-gradient(to right,
			transparent, black var(--nav-fade-start),
			black calc(100% - var(--nav-fade-end)), transparent 100%);
		-webkit-mask-image: linear-gradient(to right,
			transparent, black var(--nav-fade-start),
			black calc(100% - var(--nav-fade-end)), transparent 100%);
		transition:
			--nav-fade-start var(--duration-normal) var(--easing-out),
			--nav-fade-end var(--duration-normal) var(--easing-out);
	}
	.shell-nav.fade-start { --nav-fade-start: 24px; }
	.shell-nav.fade-end { --nav-fade-end: 24px; }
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
		transition: transform var(--duration-fast) var(--easing-out);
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
	/* The caret is a real control, so it gets a real shape: a 26px chip the
	   finger can find, with an invisible halo stretching the hit area to
	   ~40px (inset -7px) without costing any layout. Press feedback on the
	   chip, rotation on the glyph — rotating the chip would wobble its
	   corners mid-transition. */
	.shell-nav-caret {
		position: relative;
		display: flex; align-items: center; justify-content: center;
		width: 26px; height: 26px; margin: -3px 0; flex-shrink: 0;
		background: transparent; border: none; border-radius: var(--radius-sm);
		cursor: pointer; color: var(--color-text-subtle);
		font-family: var(--font-mono); font-size: var(--font-size-2xs);
		line-height: 1;
		-webkit-tap-highlight-color: transparent;
		touch-action: manipulation;
		transition:
			color var(--duration-fast) var(--easing),
			background-color var(--duration-fast) var(--easing),
			transform var(--duration-fast) var(--easing-out);
	}
	.shell-nav-caret::before { content: ''; position: absolute; inset: -7px; }
	.shell-nav-caret:active { transform: scale(0.85); }
	.shell-nav-caret.open { color: var(--color-highlight); background: var(--color-bg-alt); }
	@media (hover: hover) and (pointer: fine) {
		.shell-nav-caret:hover { color: var(--color-text); background: var(--color-bg-alt); }
	}
	.shell-nav-caret-glyph {
		display: block;
		transition: transform var(--duration-normal) var(--easing-bounce);
	}
	.shell-nav-caret.open .shell-nav-caret-glyph { transform: rotate(-180deg); }

	.shell-likes-drop {
		display: flex; flex-direction: column; position: fixed;
		padding: var(--space-xs); z-index: 1100;
		border-radius: var(--radius-sm);
		background: var(--color-bg); border: 1px solid var(--border-color);
		box-shadow: var(--shadow-md); gap: 1px; min-width: 120px;
		/* Scale in from the trigger it hangs beneath, never from center. */
		transform-origin: top left;
		transition:
			opacity var(--duration-fast) var(--easing-out),
			transform var(--duration-fast) var(--easing-out);
		@starting-style {
			opacity: 0;
			transform: scale(0.96) translateY(-2px);
		}
	}
	.shell-likes-drop .active { color: var(--color-highlight); }
	/* Child entries carry a hanging-indent tick so they read as children
	   OF likes, not as adjacent top-level pages. */
	.shell-likes-drop .shell-social-link::before {
		content: '└ ';
		color: var(--color-text-subtle);
	}

	.shell-social-actions {
		display: flex; align-items: center; gap: var(--space-xs);
		margin-left: var(--space-xs);
	}
	.shell-social-icon-btn {
		display: flex; align-items: center; justify-content: center;
		width: 24px; height: 24px; flex-shrink: 0;
		color: var(--color-text-secondary);
		border-radius: var(--radius-sm);
		text-decoration: none; outline: none;
		-webkit-tap-highlight-color: transparent;
		transition:
			color var(--duration-fast) var(--easing),
			background-color var(--duration-fast) var(--easing),
			transform var(--duration-fast) var(--easing-out);
	}
	.shell-social-icon-btn:hover, .shell-social-icon-btn:focus-visible {
		color: var(--color-highlight); background-color: var(--color-bg-alt);
	}
	.shell-social-icon-btn:active { transform: scale(0.92); }

	@media (prefers-reduced-motion: reduce) {
		/* Keep the color/opacity feedback, drop the movement: no glyph spin,
		   no dropdown slide — they appear in place instead. */
		.shell-nav-caret-glyph { transition: none; }
		.shell-likes-drop {
			transition: opacity var(--duration-fast) var(--easing-out);
			@starting-style { transform: none; }
		}
	}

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
