<script lang="ts">
	import { slide } from 'svelte/transition';
	import { quintOut } from 'svelte/easing';
	import { ChevronRight } from 'lucide-svelte';
	import { coreWordCategories } from '$lib/data/core-words';
	import Stack from '../components/Stack.svelte';
	import ScrollableContainer from '../components/ScrollableContainer.svelte';
	import CategorySection from './CategorySection.svelte';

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
