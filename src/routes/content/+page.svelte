<script lang="ts">
	import AsciiDonut from '$lib/components/AsciiDonut.svelte';
</script>

<svelte:head>
	<title>About & Process</title>
</svelte:head>

<div class="max-w-prose flex flex-col gap-xl">
	<h1 class="font-sans text-2xl font-500 tracking-tight text-text">About & Process</h1>

	<div class="flex justify-center my-8">
		<AsciiDonut />
	</div>

	<h2 class="font-sans text-lg font-500 text-text">Process</h2>

	<p class="text-sm text-text-muted font-mono">My process follows a simple loop:</p>

	<ol class="flex flex-col gap-sm text-sm text-text-secondary list-decimal list-inside">
		<li><strong>Start with constraints</strong> — What are the boundaries?</li>
		<li><strong>Prototype in code</strong> — Ideas are cheap, working code is truth.</li>
		<li><strong>Details compound</strong> — Small decisions compound into the whole.</li>
		<li><strong>Document everything</strong> — If you can't explain it, you haven't solved it.</li>
		<li><strong>Ship, then iterate</strong> — Perfect is the enemy of done.</li>
	</ol>

	<h2 class="font-sans text-lg font-500 text-text">Svelte Components</h2>

	<p class="text-sm text-text-muted">You can embed Svelte components in any page. The donut animation above is an example.</p>

	<h2 class="font-sans text-lg font-500 text-text">Content Authoring</h2>

	<p class="text-sm text-text-muted">Pages can be <code class="font-mono text-xs bg-bg-alt px-1 rounded-sm">.svelte</code>, <code class="font-mono text-xs bg-bg-alt px-1 rounded-sm">.svx</code>, or <code class="font-mono text-xs bg-bg-alt px-1 rounded-sm">.md</code> files with frontmatter. The mdsvex preprocessor handles all three, with full Shiki syntax highlighting in code blocks.</p>
</div>
