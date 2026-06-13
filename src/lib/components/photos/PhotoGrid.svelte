<script lang="ts">
	/**
	 * A wall of photographs. One component, two densities — `sm` for the home
	 * teaser strip, `md` for the full /likes/photos page — so the two surfaces
	 * render from the same markup and can't drift.
	 *
	 * The grid line does the responsive work with zero breakpoints:
	 * `repeat(auto-fill, minmax(var(--cell), 1fr))` fits as many cells as the
	 * container allows and stretches them equally. Frames are landscape (3:2,
	 * the Ricoh GR's native ratio); images lazy-load so a heavy wall stays cheap.
	 */
	import type { Photo } from '$lib/data/photos';

	let {
		items,
		size = 'md'
	}: {
		items: Photo[];
		size?: 'sm' | 'md';
	} = $props();
</script>

<ul
	class="photo-grid grid list-none pa0 ma0 gap-sm"
	style:--cell={size === 'sm' ? '8rem' : '13rem'}
>
	{#each items as photo (photo.src)}
		<li class="ma0 min-w-0">
			<figure class="frame ma0 relative overflow-hidden rounded-sm border border-border">
				<img
					src={photo.src}
					alt={photo.alt}
					loading="lazy"
					decoding="async"
					class="block w-full h-full object-cover"
				/>
			</figure>
		</li>
	{/each}
</ul>

<style>
	.photo-grid {
		grid-template-columns: repeat(auto-fill, minmax(var(--cell), 1fr));
	}
	.frame {
		aspect-ratio: 3 / 2;
		background: var(--color-bg-alt);
		box-shadow: var(--shadow-sm, 0 1px 2px rgb(0 0 0 / 0.06));
		transition:
			transform var(--duration-fast) var(--easing-out),
			box-shadow var(--duration-fast) var(--easing-out);
	}
	@media (hover: hover) and (pointer: fine) {
		li:hover .frame {
			transform: translateY(-2px);
			box-shadow: var(--shadow-md, 0 4px 12px rgb(0 0 0 / 0.12));
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.frame {
			transition: box-shadow var(--duration-fast) var(--easing-out);
		}
		li:hover .frame {
			transform: none;
		}
	}
</style>
