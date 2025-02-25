<script lang="ts">
	import { Settings } from 'lucide-svelte';
	import { layoutAdjustmentsEnabled, scrollbarsVisible } from '$lib/stores/layoutStore';
	import { fly } from 'svelte/transition';
	import { onMount } from 'svelte';

	let isOpen = false;
	let closeTimeout: NodeJS.Timeout;

	function toggleMenu() {
		isOpen = !isOpen;
		if (isOpen) {
			clearTimeout(closeTimeout);
			closeTimeout = setTimeout(() => {
				isOpen = false;
			}, 10000);
		} else {
			clearTimeout(closeTimeout);
		}
	}

	onMount(() => {
		return () => clearTimeout(closeTimeout);
	});
</script>

<div class="fixed right-4 bottom-4 z-50">
	<button
		on:click={toggleMenu}
		class="rounded-full p-2 shadow-lg transition-all duration-200 hover:shadow-xl {isOpen
			? 'bg-gray-200'
			: 'bg-white'}"
	>
		<Settings class="size-6 {isOpen ? 'text-blue-600' : 'text-gray-600'}" />
	</button>

	{#if isOpen}
		<div
			class="absolute right-0 bottom-14 min-w-[200px] rounded-lg bg-white p-4 shadow-xl"
			transition:fly={{ y: 20, duration: 200 }}
		>
			<div class="flex items-center justify-between gap-4">
				<span class="text-sm text-gray-700">Layout Adjustments</span>
				<label class="relative inline-flex cursor-pointer items-center">
					<input type="checkbox" bind:checked={$layoutAdjustmentsEnabled} class="peer sr-only" />
					<div
						class="peer h-6 w-11 rounded-full bg-gray-200 peer-checked:bg-blue-500 peer-focus:outline-none after:absolute after:start-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:after:translate-x-full peer-checked:after:border-white rtl:peer-checked:after:-translate-x-full"
					></div>
				</label>
			</div>

			<div class="mt-3 flex items-center justify-between gap-4">
				<span class="text-sm text-gray-700">Show Scrollbars</span>
				<label class="relative inline-flex cursor-pointer items-center">
					<input type="checkbox" bind:checked={$scrollbarsVisible} class="peer sr-only" />
					<div
						class="peer h-6 w-11 rounded-full bg-gray-200 peer-checked:bg-blue-500 peer-focus:outline-none after:absolute after:start-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:after:translate-x-full peer-checked:after:border-white rtl:peer-checked:after:-translate-x-full"
					></div>
				</label>
			</div>
		</div>
	{/if}
</div>
