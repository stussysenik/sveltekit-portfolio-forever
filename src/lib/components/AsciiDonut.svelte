<script lang="ts">
	let asciiOutput = $state('');
	let animationFrame: number;
	let lastFrameTime = 0;
	const targetFPS = 30;
	const frameInterval = 1000 / targetFPS;
	let A = 0;
	let B = 0;
	// TODO: Optimize donut rendering performance
	// FIXME: Add mobile-specific frame rate throttling
	const width = 64;
	const height = 32;
	const bufferSize = width * height;
	const TAU = Math.PI * 2;

	function renderDonut() {
		A = (A + 0.025) % TAU;
		B = (B + 0.05) % TAU;

		const output = new Array(height).fill('').map(() => new Array(width).fill(' '));
		const zBuffer = new Array(bufferSize).fill(0);

		const sinA = Math.sin(A), cosA = Math.cos(A);
		const sinB = Math.sin(B), cosB = Math.cos(B);

		for (let j = 0; j < TAU; j += 0.07) {
			const sinJ = Math.sin(j), cosJ = Math.cos(j);
			for (let i = 0; i < TAU; i += 0.02) {
				const sinI = Math.sin(i), cosI = Math.cos(i);

				const h = cosJ + 2;
				const D = 1 / (sinI * h * sinA + sinJ * cosA + 5);
				const t = sinI * h * cosA - sinJ * sinA;

				const x = Math.floor(width / 2 + (width / 2) * D * (cosI * h * cosB - t * sinB));
				const y = Math.floor(height / 2 + (height * 0.55) * D * (cosI * h * sinB + t * cosB));
				const o = x + width * y;
				const N = Math.floor(8 * ((sinJ * sinA - sinI * cosJ * cosA) * cosB - sinI * cosJ * sinA - sinJ * cosA - cosI * cosJ * sinB));

				if (y < height && y >= 0 && x >= 0 && x < width && D > zBuffer[o]) {
					zBuffer[o] = D;
					output[y][x] = '.,-~:;=!*#$@'[N > 0 ? N : 0];
				}
			}
		}

		asciiOutput = output.map(row => row.join('')).join('\n');
	}

	function loop(time: number) {
		if (time - lastFrameTime >= frameInterval) {
			renderDonut();
			lastFrameTime = time;
		}
		animationFrame = requestAnimationFrame(loop);
	}

	$effect(() => {
		animationFrame = requestAnimationFrame(loop);
		return () => cancelAnimationFrame(animationFrame);
	});
</script>

<div class="donut-container">
	<pre class="donut-pre">{asciiOutput}</pre>
</div>

<style>
	.donut-container {
		overflow: hidden;
		max-width: 100%;
		width: 100%;
		display: flex;
		justify-content: center;
		align-items: center;
	}
	.donut-pre {
		font-family: var(--font-mono);
		font-size: var(--font-size-2xs);
		line-height: 1;
		color: var(--color-highlight);
		white-space: pre;
		margin: 0;
		padding: 0;
		flex-shrink: 0;
	}
	@media (min-width: 768px) {
		.donut-pre {
			font-size: var(--font-size-xs);
		}
	}
</style>
