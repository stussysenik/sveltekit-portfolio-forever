<script lang="ts">
    import { heading, text } from "$lib/styles/typography";
    import { processSteps, profile } from "$lib/data/content";
</script>

<svelte:head>
    <title>Process | {profile.name}</title>
    <meta name="description" content="How I work" />
</svelte:head>

<div class="flex flex-col gap-xl max-w-prose">
    <p>REMIX, RE-THINK RE:IMAGINE</p>
    <!-- <header class="flex flex-col gap-sm">
		<h1 class={heading({ level: 'page' })}>Process</h1>
		<p class={text({ size: 'sm', family: 'mono', color: 'muted' })}>How things get made</p>
	</header>

	<div class="flex flex-col gap-lg">
		{#each processSteps as step, i}
			<div class="flex gap-md items-start">
				<span class={`font-bold min-w-[2ch] ${text({ size: 'lg', family: 'mono', weight: 'bold', color: 'accent' })}`}>{step.number}</span>
				<div class="flex flex-col gap-xs">
					<h2 class={text({ size: 'sm', weight: 'medium' })}>{step.title}</h2>
					{#if step.ascii}
						<pre class={text({ size: '2xs', family: 'mono', color: 'muted', leading: 'tight' })}>{step.ascii.trim()}</pre>
					{/if}
				</div>
			</div>
		{/each}
	</div>

	<details class="border border-color rounded-md p-md">
		<summary class={`${text({ size: 'xs', family: 'mono', color: 'accent' })} cursor-pointer select-none`}>[ expand: principles ]</summary>
		<ul class="flex flex-col gap-xs mt-md">
			<li class={text({ size: 'sm', family: 'mono', color: 'muted' })}>→ Start with constraints</li>
			<li class={text({ size: 'sm', family: 'mono', color: 'muted' })}>→ Prototype in code</li>
			<li class={text({ size: 'sm', family: 'mono', color: 'muted' })}>→ Details compound</li>
			<li class={text({ size: 'sm', family: 'mono', color: 'muted' })}>→ Document everything</li>
			<li class={text({ size: 'sm', family: 'mono', color: 'muted' })}>→ Ship, then iterate</li>
		</ul>
	</details> -->
</div>
