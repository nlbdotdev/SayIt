<script lang="ts">
	import { slide } from 'svelte/transition';
	import { quintOut } from 'svelte/easing';
	import { ChevronRight } from 'lucide-svelte';
	import { coreWordCategories } from '$lib/data/core-words';
	import Stack from '../components/Stack.svelte';
	import ScrollableContainer from '../components/ScrollableContainer.svelte';
	import WordButton from '../components/WordButton.svelte';

	let expandedCategory: string | null = null;

	function toggleCategory(categoryName: string) {
		expandedCategory = expandedCategory === categoryName ? null : categoryName;
	}

	// Generate a background color based on index
	function getBgColor(index: number): string {
		const colors = [
			'bg-blue-100',
			'bg-green-100',
			'bg-yellow-100',
			'bg-purple-100',
			'bg-pink-100'
		];
		return colors[index % colors.length];
	}
</script>

<Stack direction="column" class="h-full w-full overflow-hidden rounded-lg bg-gray-50 p-6 shadow-sm">
	<!-- Header with breadcrumb -->
	<div class="mb-2 flex items-center gap-4">
		<h2 class="text-2xl font-medium text-gray-700">Core Words</h2>
		{#if expandedCategory}
			<ChevronRight class="size-6 text-gray-400" />
			<span class="text-2xl font-medium text-blue-600">{expandedCategory}</span>
		{/if}
	</div>
	
	<ScrollableContainer direction="vertical">

		<div class="flex flex-col gap-4 p-4">

		<Stack direction="column" spacing={4} class="p-4">
			{#each coreWordCategories as category, i}
				{@const isExpanded = expandedCategory === category.name}
				<div
					class="transition-all duration-300 ease-out"
					class:expanded={isExpanded}
					transition:slide={{duration: 300, easing: quintOut}}
				>
					{#if !expandedCategory || isExpanded}
						<Stack direction="column" spacing={4}>
							<!-- Category button -->
							<button
								on:click={() => toggleCategory(category.name)}
								class="flex h-20 w-full items-center justify-center rounded-xl {getBgColor(i)} p-4 font-medium shadow-sm transition-all hover:shadow-md hover:brightness-105"
							>
								{category.name}
							</button>

							<!-- Words container -->
							{#if !isExpanded}
								<ScrollableContainer direction="horizontal">
									<div class="flex gap-6 p-4">
										{#each Object.entries(category.words) as [word, emoji]}
											<WordButton {word} {emoji} size="sm" />
										{/each}
									</div>
								</ScrollableContainer>
							{:else}
								<div 
									class="grid grid-cols-4 gap-6 rounded-xl bg-white p-6 shadow-inner"
									transition:slide={{duration: 300, easing: quintOut}}
								>
									{#each Object.entries(category.words) as [word, emoji]}
										<WordButton {word} {emoji} size="lg" />
									{/each}
								</div>
							{/if}
						</Stack>
					{/if}
				</div>
			{/each}
		</Stack>
	</div>

	</ScrollableContainer>
</Stack>

<style>
</style>
