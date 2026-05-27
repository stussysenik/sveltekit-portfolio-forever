<script lang="ts">
	import { text } from '$lib/styles/typography';

	let { showAfter = 300 } = $props();

	let visible = $state(false);
	let soundEnabled = $state(true);
	let elevating = $state(false);
	let currentFloor = $state(0);
	let totalFloors = $state(0);

	const ELEVATOR_MUSIC = 'https://tholman.com/elevator.js/music/elevator.mp3';
	const DING_SOUND = 'https://tholman.com/elevator.js/music/ding.mp3';

	$effect(() => {
		function handleScroll() {
			visible = window.scrollY > showAfter;
		}
		window.addEventListener('scroll', handleScroll, { passive: true });
		return () => window.removeEventListener('scroll', handleScroll);
	});

	function goToTop() {
		const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
		totalFloors = Math.ceil(maxScroll / 100);
		currentFloor = totalFloors;
		elevating = true;

		if (soundEnabled) {
			const audio = new Audio(ELEVATOR_MUSIC);
			audio.volume = 0.3;
			audio.play().catch(() => {});
		}

		const start = window.scrollY;
		const duration = 3000;
		const startTime = performance.now();

		function animate(currentTime: number) {
			const elapsed = currentTime - startTime;
			const progress = Math.min(elapsed / duration, 1);
			const eased = 1 - Math.pow(1 - progress, 3);
			const current = start * (1 - eased);
			window.scrollTo(0, current);
			currentFloor = Math.ceil((totalFloors * (1 - eased)));

			if (progress < 1) {
				requestAnimationFrame(animate);
			} else {
				elevating = false;
				if (soundEnabled) {
					const ding = new Audio(DING_SOUND);
					ding.volume = 0.5;
					ding.play().catch(() => {});
				}
			}
		}
		requestAnimationFrame(animate);
	}
</script>

{#if visible}
	<button
		onclick={goToTop}
		class="fixed bottom-20 right-4 z-50 flex items-center gap-2 px-3 py-2 bg-surface border border-color rounded-md shadow-md {text({ size: 'xs', family: 'mono', color: 'muted' })} hover:text-accent hover:border-accent transition-all"
		aria-label="Back to top"
	>
		<span class="text-xs" aria-hidden="true">↑</span>
		<span class="{text({ size: '2xs' })}">{currentFloor}/{totalFloors || '~'}</span>
	</button>
{/if}
