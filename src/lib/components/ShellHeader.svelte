<script lang="ts">
	import { siteConfig, socialLinks } from '$lib/data/content';

	let { currentPath = '' } = $props();

	const primaryNav = [
		{ href: '/process', label: 'process' },
		{ href: '/works', label: 'works' },
		{ href: '/talks', label: 'talks' },
		{ href: '/blog', label: 'blog' },
	];

	const secondaryNav = [
		{ href: '/photography', label: 'photography' },
		{ href: '/books', label: 'books' },
		{ href: '/likes', label: 'likes' },
		{ href: '/now', label: 'now' },
	];

	const utilityNav = [
		{ href: '/cv', label: 'cv' },
		{ href: '/gifts', label: 'gifts' },
		{ href: '/terminal', label: 'terminal' },
	];

	let socialExpanded = $state(false);

	function toggleSocial() {
		socialExpanded = !socialExpanded;
	}

	function isActive(href: string): boolean {
		if (href === '/') return currentPath === '/';
		return currentPath.startsWith(href);
	}
</script>

<div class="shell-header">
	<div class="shell-header-inner">
		<a href="/" class="shell-header-brand" class:active={currentPath === '/'}>
			{siteConfig.name}
		</a>

		<div class="shell-header-actions">
			<!-- Mobile-only compact nav -->
			<nav class="shell-header-nav-mobile" aria-label="Main">
				{#each [...primaryNav, ...secondaryNav, ...utilityNav] as item}
					<a href={item.href} class="shell-nav-link" class:active={isActive(item.href)}>
						{item.label}
					</a>
				{/each}
			</nav>

			<!-- Desktop: grouped nav rows -->
			<nav class="shell-header-nav-desktop" aria-label="Main">
				<div class="shell-nav-row">
					{#each primaryNav as item}
						<a href={item.href} class="shell-nav-link" class:active={isActive(item.href)}>
							{item.label}
						</a>
					{/each}
					<span class="shell-nav-sep" aria-hidden="true">/</span>
					{#each secondaryNav as item}
						<a href={item.href} class="shell-nav-link" class:active={isActive(item.href)}>
							{item.label}
						</a>
					{/each}
					<span class="shell-nav-sep" aria-hidden="true">/</span>
					{#each utilityNav as item}
						<a href={item.href} class="shell-nav-link" class:active={isActive(item.href)}>
							{item.label}
						</a>
					{/each}
					<span class="shell-nav-sep" aria-hidden="true">/</span>
					<a href="/admin" class="shell-nav-link" class:active={isActive('/admin')}>@</a>
				</div>
			</nav>

			<button
				onclick={toggleSocial}
				aria-expanded={socialExpanded}
				aria-label="Toggle social links"
				class="shell-social-toggle"
			>
				{socialExpanded ? '×' : '@'}
			</button>

			{#if socialExpanded}
				<nav class="shell-social-dropdown" aria-label="Social">
					{#each socialLinks as link}
						<a href={link.url} target="_blank" rel="noopener" class="shell-social-link">
							{link.label}
						</a>
					{/each}
				</nav>
			{/if}
		</div>
	</div>
</div>

<style>
	.shell-header {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 1000;
		background: color-mix(in srgb, var(--color-bg), transparent 15%);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
		border-bottom: 1px solid color-mix(in srgb, var(--border-color), transparent 50%);
	}
	.shell-header-inner {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		max-width: var(--container-max);
		margin: 0 auto;
		padding: var(--space-sm) var(--container-padding);
	}
	.shell-header-brand {
		font-family: var(--font-sans);
		font-size: var(--font-size-base);
		font-weight: 500;
		letter-spacing: var(--letter-spacing-tight);
		color: var(--color-text);
		text-decoration: none;
		flex-shrink: 0;
		margin-right: var(--space-md);
	}
	.shell-header-brand:hover,
	.shell-header-brand.active { color: var(--color-highlight); }
	.shell-header-actions {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
		position: relative;
		flex: 1 1 auto;
		justify-content: flex-end;
		overflow: hidden;
	}

	/* Mobile: single scrollable row */
	.shell-header-nav-mobile {
		display: flex;
		flex-wrap: nowrap;
		overflow-x: auto;
		overflow-y: hidden;
		gap: 0;
		-webkit-overflow-scrolling: touch;
		scrollbar-width: none;
		mask-image: linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%);
		-webkit-mask-image: linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%);
	}
	.shell-header-nav-mobile::-webkit-scrollbar { display: none; }

	/* Desktop: single wrapped row with separators */
	.shell-header-nav-desktop { display: none; }
	.shell-nav-row {
		display: flex;
		flex-wrap: nowrap;
		align-items: center;
		gap: 0;
	}

	.shell-nav-link {
		font-family: var(--font-mono);
		font-size: var(--font-size-xs);
		font-weight: 500;
		color: var(--color-text-secondary);
		text-transform: lowercase;
		text-decoration: none;
		padding: var(--space-xs) var(--space-xs);
		position: relative;
		transition: color var(--duration-fast) cubic-bezier(0.25,0.1,0.25,1);
		white-space: nowrap;
		flex-shrink: 0;
	}
	.shell-nav-link::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: var(--space-xs);
		right: var(--space-xs);
		height: 2px;
		background: var(--color-highlight);
		transform: scaleX(0);
		transform-origin: right;
		transition: transform var(--duration-fast) cubic-bezier(0,0,0.2,1);
	}
	.shell-nav-link:hover,
	.shell-nav-link.active {
		color: var(--color-text);
	}
	.shell-nav-link:hover::after,
	.shell-nav-link.active::after {
		transform: scaleX(1);
		transform-origin: left;
	}

	.shell-nav-sep {
		font-family: var(--font-mono);
		font-size: var(--font-size-2xs);
		color: var(--color-text-subtle);
		opacity: 0.3;
		padding: 0 1px;
		flex-shrink: 0;
		user-select: none;
	}

	.shell-social-toggle {
		display: flex;
		align-items: center;
		justify-content: center;
		align-self: center;
		width: 24px;
		height: 24px;
		font-family: var(--font-mono);
		font-size: var(--font-size-xs);
		font-weight: 600;
		color: var(--color-text);
		background: transparent;
		border: 1px solid var(--border-color-strong);
		border-radius: var(--radius-sm);
		cursor: pointer;
		flex-shrink: 0;
		transition: all var(--duration-fast) cubic-bezier(0.25,0.1,0.25,1);
	}
	.shell-social-toggle:hover {
		color: var(--color-highlight);
		border-color: var(--color-highlight);
	}

	.shell-social-dropdown {
		display: flex;
		flex-direction: column;
		position: absolute;
		top: 100%;
		right: 0;
		margin-top: var(--space-xs);
		background: var(--color-bg);
		border: 1px solid var(--border-color);
		border-radius: var(--radius-md);
		padding: var(--space-xs);
		z-index: 200;
		box-shadow: var(--shadow-lg);
		gap: 2px;
		min-width: 140px;
	}
	.shell-social-link {
		display: block;
		width: 100%;
		font-family: var(--font-mono);
		font-size: var(--font-size-xs);
		font-weight: 500;
		color: var(--color-text-muted);
		padding: var(--space-xs) var(--space-sm);
		border-radius: var(--radius-sm);
		transition: all var(--duration-fast) cubic-bezier(0.25,0.46,0.45,0.94);
		text-decoration: none;
		white-space: nowrap;
	}
	.shell-social-link:hover {
		background: var(--color-surface);
		color: var(--color-highlight);
	}

	@media (min-width: 768px) {
		.shell-header-nav-mobile { display: none; }
		.shell-header-nav-desktop { display: flex; }
		.shell-header-brand { font-size: var(--font-size-lg); }
		.shell-header-actions { gap: var(--space-lg); }
		.shell-nav-link {
			font-size: var(--font-size-sm);
			padding: var(--space-xs) var(--space-sm);
		}
		.shell-nav-link::after {
			left: var(--space-sm);
			right: var(--space-sm);
		}
	}
	@media (max-width: 380px) {
		.shell-nav-link {
			font-size: var(--font-size-2xs);
			padding: var(--space-2xs) var(--space-xs);
		}
	}
</style>
