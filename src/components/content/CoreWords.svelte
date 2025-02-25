<script lang="ts">
	import { slide } from 'svelte/transition';
	import { quintOut } from 'svelte/easing';
	import { Home, ChevronRight } from 'lucide-svelte';
	import { coreWordCategories } from '$lib/data/core-words';
	import Stack from '../components/Stack.svelte';
	import ScrollableContainer from '../components/ScrollableContainer.svelte';
	import CategorySection from './CategorySection.svelte';

	let expandedCategory: string | null = null;

	function toggleCategory(categoryName: string) {
		expandedCategory = expandedCategory === categoryName ? null : categoryName;
	}

	function resetCategory() {
		expandedCategory = null;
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
		<div class="flex items-center gap-3">
			<Home class="size-6 text-gray-600" />
			<button
				class="text-2xl font-medium text-gray-700 hover:text-blue-600 transition-colors duration-200"
				on:click={resetCategory}
			>
				Core Words
			</button>
		</div>
		{#if expandedCategory}
			<div class="flex items-center gap-3">
				<ChevronRight class="size-6 text-gray-400" />
				<span class="text-2xl font-medium text-blue-600">{expandedCategory}</span>
			</div>
		{/if}
	</div>
	
	<ScrollableContainer direction="vertical">
		<div class="flex flex-col gap-4 p-4">
			{#each coreWordCategories as category, i}
				{@const isExpanded = expandedCategory === category.name}
				<div
					class="transition-all duration-300 ease-out"
					class:expanded={isExpanded}
					transition:slide={{duration: 300, easing: quintOut}}
				>
					{#if !expandedCategory || isExpanded}
						<CategorySection
							{category}
							{isExpanded}
							bgColor={getBgColor(i)}
							onToggle={() => toggleCategory(category.name)}
						/>
					{/if}
				</div>
			{/each}
		</div>
	</ScrollableContainer>
</Stack>

<style>
</style>
