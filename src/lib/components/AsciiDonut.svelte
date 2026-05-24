<script lang="ts">
	let asciiOutput = $state('');
	let animationFrame: number;
	let lastFrameTime = 0;
	const targetFPS = 30;
	const frameInterval = 1000 / targetFPS;
	let A = 0;
	let B = 0;

	const width = 100;
	const height = 32;
	const bufferSize = width * height;

	function renderDonut() {
		A += 0.07;
		B += 0.03;

		const output = new Array(height).fill('').map(() => new Array(width).fill(' '));
		const zBuffer = new Array(bufferSize).fill(0);

		const sinA = Math.sin(A), cosA = Math.cos(A);
		const sinB = Math.sin(B), cosB = Math.cos(B);

		for (let j = 0; j < 6.28; j += 0.07) {
			const sinJ = Math.sin(j), cosJ = Math.cos(j);
			for (let i = 0; i < 6.28; i += 0.02) {
				const sinI = Math.sin(i), cosI = Math.cos(i);

				const h = cosJ + 2;
				const D = 1 / (sinI * h * sinA + sinJ * cosA + 5);
				const t = sinI * h * cosA - sinJ * sinA;

				const x = Math.floor(width / 2 + (width / 2) * D * (cosI * h * cosB - t * sinB));
				const y = Math.floor(height / 2 + (height / 4) * D * (cosI * h * sinB + t * cosB));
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

<pre class="font-mono text-2xs md:text-xs leading-tight text-text-subtle" style="overflow:visible">{asciiOutput}</pre>
