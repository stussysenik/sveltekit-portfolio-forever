<script lang="ts">
	import { heading, text, label } from '$lib/styles/typography';
	import { cvData, type CVEntry } from '$lib/data/cv';
	import { tools, type Tool } from '$lib/data/content';

	function formatDateRange(start: string, end?: string): string {
		const startDate = new Date(start);
		const startStr = startDate.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
		if (!end) return startStr;
		if (end === 'present') return `${startStr} → present`;
		const endDate = new Date(end);
		return `${startStr} → ${endDate.toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}`;
	}

	const experience = cvData.workExperience;
	const education = cvData.education;

	const toolsByCategory: Record<string, Tool[]> = {};
	for (const tool of tools) {
		(toolsByCategory[tool.category] ??= []).push(tool);
	}
</script>

<svelte:head>
	<title>CV | {cvData.name}</title>
</svelte:head>

<div class="flex flex-col gap-2xl">
	<header class="flex flex-col gap-sm">
		<h1 class={heading({ level: 'page' })}>{cvData.name}</h1>
		<p class={`${text({ size: 'sm', family: 'mono', color: 'muted' })} max-w-prose`}>{cvData.summary}</p>
	</header>

	<section>
		<div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color">
			<span class="text-accent text-sm">◆</span>
			<h2 class={heading({ level: 'section' })}>EXPERIENCE</h2>
			<span class={label({ size: '2xs', color: 'subtle' })}>({experience.length})</span>
		</div>
		<div class="flex flex-col gap-lg">
			{#each experience as entry}
				<div class="flex flex-col gap-xs">
					<div class="flex items-baseline justify-between gap-sm">
						<span class={text({ size: 'sm', weight: 'medium' })}>{entry.title}</span>
						<span class={`${label({ size: '2xs', color: 'subtle' })} whitespace-nowrap`}>{formatDateRange(entry.startDate, entry.endDate)}</span>
					</div>
					{#if entry.organization}
						<span class={text({ size: 'xs', family: 'mono', color: 'muted' })}>{entry.organization}{entry.location ? ` · ${entry.location}` : ''}</span>
					{/if}
					{#if entry.description}
						<p class={text({ size: 'sm', color: 'secondary' })}>{entry.description}</p>
					{/if}
				</div>
			{/each}
		</div>
	</section>

	<section>
		<div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color">
			<span class="text-accent text-sm">◆</span>
			<h2 class={heading({ level: 'section' })}>EDUCATION</h2>
			<span class={label({ size: '2xs', color: 'subtle' })}>({education.length})</span>
		</div>
		<div class="flex flex-col gap-lg">
			{#each education as entry}
				<div class="flex flex-col gap-xs">
					<div class="flex items-baseline justify-between gap-sm">
						<span class={text({ size: 'sm', weight: 'medium' })}>{entry.title}</span>
						<span class={`${label({ size: '2xs', color: 'subtle' })} whitespace-nowrap`}>{formatDateRange(entry.startDate, entry.endDate)}</span>
					</div>
					{#if entry.organization}
						<span class={text({ size: 'xs', family: 'mono', color: 'muted' })}>{entry.organization}</span>
					{/if}
				</div>
			{/each}
		</div>
	</section>

	<section>
		<div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color">
			<span class="text-accent text-sm">◆</span>
			<h2 class={heading({ level: 'section' })}>TOOLS</h2>
		</div>
		<div class="flex flex-col gap-md">
			{#each Object.entries(toolsByCategory) as [category, categoryTools]}
				<div class="flex flex-col gap-xs">
					<span class={label({ size: '2xs', upper: true, color: 'subtle' })}>{category}</span>
					<div class="flex flex-wrap gap-xs">
						{#each categoryTools as tool}
							<span class={`inline-flex items-center gap-xs ${label({ size: '2xs', upper: true, color: 'muted', weight: 'medium' })} px-xs py-2xs bg-bg-alt border border-color rounded-sm`}>{tool.name}</span>
						{/each}
					</div>
				</div>
			{/each}
		</div>
	</section>

	<section>
		<div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color">
			<span class="text-accent text-sm">◆</span>
			<h2 class={heading({ level: 'section' })}>LANGUAGES</h2>
		</div>
		<div class="flex flex-wrap gap-md">
			{#each cvData.languages as lang}
				<div class="flex items-baseline gap-xs">
					<span class={text({ size: 'sm', family: 'mono', weight: 'medium' })}>{lang.name}</span>
					<span class={text({ size: 'xs', color: 'muted' })}>{lang.level}</span>
				</div>
			{/each}
		</div>
	</section>
</div>
