<script lang="ts">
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
		<h1 class="font-sans text-2xl font-500 tracking-tight text-text">{cvData.name}</h1>
		<p class="font-mono text-sm text-text-muted leading-relaxed max-w-prose">{cvData.summary}</p>
	</header>

	<section>
		<div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color">
			<span class="text-accent text-sm">◆</span>
			<h2 class="font-sans text-xs font-600 tracking-widest text-text">EXPERIENCE</h2>
			<span class="font-mono text-2xs text-text-subtle">({experience.length})</span>
		</div>
		<div class="flex flex-col gap-lg">
			{#each experience as entry}
				<div class="flex flex-col gap-xs">
					<div class="flex items-baseline justify-between gap-sm">
						<span class="text-sm font-500 text-text">{entry.title}</span>
						<span class="font-mono text-2xs text-text-subtle whitespace-nowrap">{formatDateRange(entry.startDate, entry.endDate)}</span>
					</div>
					{#if entry.organization}
						<span class="text-xs text-text-muted font-mono">{entry.organization}{entry.location ? ` · ${entry.location}` : ''}</span>
					{/if}
					{#if entry.description}
						<p class="text-sm text-text-secondary leading-relaxed">{entry.description}</p>
					{/if}
				</div>
			{/each}
		</div>
	</section>

	<section>
		<div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color">
			<span class="text-accent text-sm">◆</span>
			<h2 class="font-sans text-xs font-600 tracking-widest text-text">EDUCATION</h2>
			<span class="font-mono text-2xs text-text-subtle">({education.length})</span>
		</div>
		<div class="flex flex-col gap-lg">
			{#each education as entry}
				<div class="flex flex-col gap-xs">
					<div class="flex items-baseline justify-between gap-sm">
						<span class="text-sm font-500 text-text">{entry.title}</span>
						<span class="font-mono text-2xs text-text-subtle whitespace-nowrap">{formatDateRange(entry.startDate, entry.endDate)}</span>
					</div>
					{#if entry.organization}
						<span class="text-xs text-text-muted font-mono">{entry.organization}</span>
					{/if}
				</div>
			{/each}
		</div>
	</section>

	<section>
		<div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color">
			<span class="text-accent text-sm">◆</span>
			<h2 class="font-sans text-xs font-600 tracking-widest text-text">TOOLS</h2>
		</div>
		<div class="flex flex-col gap-md">
			{#each Object.entries(toolsByCategory) as [category, categoryTools]}
				<div class="flex flex-col gap-xs">
					<span class="font-mono text-2xs uppercase tracking-wider text-text-subtle">{category}</span>
					<div class="flex flex-wrap gap-xs">
						{#each categoryTools as tool}
							<span class="inline-flex items-center gap-xs font-mono text-2xs font-medium uppercase tracking-wider text-text-muted px-xs py-2xs bg-bg-alt border border-color rounded-sm">{tool.name}</span>
						{/each}
					</div>
				</div>
			{/each}
		</div>
	</section>

	<section>
		<div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color">
			<span class="text-accent text-sm">◆</span>
			<h2 class="font-sans text-xs font-600 tracking-widest text-text">LANGUAGES</h2>
		</div>
		<div class="flex flex-wrap gap-md">
			{#each cvData.languages as lang}
				<div class="flex items-baseline gap-xs">
					<span class="text-sm font-mono font-500 text-text">{lang.name}</span>
					<span class="text-xs text-text-muted">{lang.level}</span>
				</div>
			{/each}
		</div>
	</section>
</div>
