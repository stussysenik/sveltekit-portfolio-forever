<script lang="ts">
	import { profile } from '$lib/data/content';
	import { heading, text, label } from '$lib/styles/typography';

	const works = [
		{
			title: 'Liminal Architectures',
			items: ['Transit zones at dawn — bus terminals, ferry docks, subway platforms', 'Concrete geometries with standing water', 'Fluorescent light as natural element']
		},
		{
			title: 'Motion Studies',
			items: ['Long exposure of crowd flow at Grand Central', 'Subway car kinetic studies — the NYCT feeling', 'Pedestrian rhythm on Flatbush Avenue']
		},
		{
			title: 'Signal / Noise',
			items: ['FM transmitter interference patterns captured with SDR', 'CRT decay — the last broadcast tubes', 'Packet loss as aesthetic — fragmented transmission']
		},
		{
			title: 'Praha Nocturnes',
			items: ['Karlův most at 4:00 AM — zero tourists', 'Tram wires forming a catenary against winter sky', 'Náplavka reflection series — river as mirror']
		},
		{
			title: 'Interface Portraits',
			items: ['Screens photographed as landscape', 'Code as texture — macro shots of terminal windows', 'Circuit board topologies at 10x magnification']
		}
	];

	const equipment = ['Leica M6 · 35mm Summicron', 'Hasselblad 500C/M · 80mm Planar', 'Sony A7R V · 24-70 GM II', 'iPhone 16 Pro — computational raw'];
</script>

<svelte:head>
	<title>Photography · {profile.name}</title>
</svelte:head>

<div class="flex flex-col gap-xl max-w-prose">
	<section>
		<div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color">
			<span class="text-accent text-sm">◆</span>
			<h1 class={heading({ level: 'section' })}>PHOTOGRAPHY</h1>
			<span class={label({ size: '2xs', color: 'subtle' })}>visual log</span>
		</div>
		<p class={text({ size: 'sm', color: 'secondary' })}>Photography as computational practice — the camera as sensor array, the frame as data structure. NYC and Prague as twin operating environments.</p>
	</section>

	<section class="flex flex-col gap-lg">
		{#each works as w}
			<div class="flex flex-col gap-xs pb-md border-b border-color-subtle">
				<h2 class={label({ size: 'xs', upper: true, color: 'muted' })}>{w.title}</h2>
				<ul class="flex flex-col gap-0.5">
					{#each w.items as item}
						<li class={text({ size: 'sm', color: 'secondary' })}>{item}</li>
					{/each}
				</ul>
			</div>
		{/each}
	</section>

	<section class="mt-lg">
		<h2 class={`${label({ size: 'xs', upper: true, color: 'subtle' })} mb-sm`}>EQUIPMENT</h2>
		<ul class="flex flex-col gap-xs">
			{#each equipment as eq}
				<li class={text({ size: 'xs', family: 'mono', color: 'muted' })}>{eq}</li>
			{/each}
		</ul>
	</section>
</div>
