<script lang="ts">
	import { layoutConfig } from '$lib/data/layout-config';
	import { onMount } from 'svelte';

	let timeString = $state('');

	onMount(() => {
		const updateTime = () => {
			const now = new Date();
			timeString = now.toLocaleTimeString('en-US', {
				hour: 'numeric',
				minute: '2-digit'
			});
		};
		updateTime();
		const interval = setInterval(updateTime, 1000);
		
		const isVisible = layoutConfig.showWipBanner && layoutConfig.wipBannerPosition !== 'hidden';
		if (isVisible) {
			document.documentElement.style.setProperty('--wip-banner-height', '26px');
		} else {
			document.documentElement.style.setProperty('--wip-banner-height', '0px');
		}
		
		return () => {
			clearInterval(interval);
			document.documentElement.style.setProperty('--wip-banner-height', '0px');
		};
	});
</script>

{#if layoutConfig.showWipBanner && layoutConfig.wipBannerPosition !== 'hidden'}
	<div 
		class="wip-banner" 
		class:sticky={layoutConfig.wipBannerPosition === 'sticky' || layoutConfig.wipBannerPosition === 'top'}
	>
		<div class="nyan-cat">
			<img src="/nyan-cat.gif" alt="Nyan Cat" />
		</div>
		
		<div class="wip-content">
			<span class="wip-text">
				WIP — WEBSITE IS UNDER MAINTENANCE [ {timeString} ]
			</span>
		</div>
	</div>
{/if}

<style>
	.wip-banner {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		background: #8ACE00; /* Brat green */
		color: #000000;
		font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		text-align: center;
		height: 26px;
		line-height: 26px;
		overflow: hidden;
		z-index: 9999;
	}
	
	.wip-banner.sticky {
		position: fixed;
	}

	.nyan-cat {
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
		left: -100px;
		height: 20px;
		animation: fly 8s linear infinite;
		z-index: 0;
	}

	.nyan-cat img {
		height: 100%;
		width: auto;
		display: block;
	}

	@keyframes fly {
		0% { transform: translate(-100px, -50%); }
		100% { transform: translate(calc(100vw + 100px), -50%); }
	}

	.wip-content {
		position: relative;
		z-index: 1;
		display: flex;
		justify-content: center;
		align-items: center;
		height: 100%;
	}
	
	.wip-text {
		display: inline-block;
		/* Text shadow acts as a stroke to ensure legibility when the rainbow passes behind, 
		   avoiding the ugly solid block background */
		text-shadow: 
			-2px -2px 0 #8ACE00,  
			 2px -2px 0 #8ACE00,
			-2px  2px 0 #8ACE00,
			 2px  2px 0 #8ACE00;
		padding: 0 10px;
	}
</style>
