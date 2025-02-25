<script lang="ts">
	import { slide } from 'svelte/transition';
	import { quintOut } from 'svelte/easing';
	import { ChevronRight } from 'lucide-svelte';

	// Sample data structure for core words categories
	const categories = [
		{
			id: 1,
			name: 'Actions',
			words: ['run', 'jump', 'eat', 'sleep', 'play', 'write', 'read', 'sing', 'dance', 'walk']
		},
		{
			id: 2,
			name: 'Feelings',
			words: ['happy', 'sad', 'angry', 'excited', 'tired', 'scared', 'proud', 'calm', 'worried', 'loved']
		},
		{
			id: 3,
			name: 'Objects',
			words: ['book', 'ball', 'toy', 'phone', 'chair', 'table', 'car', 'house', 'tree', 'food']
		},
		{
			id: 4,
			name: 'People',
			words: ['mom', 'dad', 'friend', 'teacher', 'doctor', 'sister', 'brother', 'baby', 'family', 'helper']
		},
		{
			id: 5,
			name: 'Places',
			words: ['home', 'school', 'park', 'store', 'hospital', 'beach', 'zoo', 'library', 'garden', 'restaurant']
		}
	];

	let expandedCategory: number | null = null;

	function toggleCategory(categoryId: number) {
		expandedCategory = expandedCategory === categoryId ? null : categoryId;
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

	$: activeCategoryName = expandedCategory 
		? categories.find(c => c.id === expandedCategory)?.name 
		: null;
</script>

<div class="core-words-container flex h-full w-full flex-col overflow-hidden rounded-lg bg-gray-50 p-6 shadow-sm">
	<!-- Header with breadcrumb -->
	<div class="mb-6 flex items-center gap-2">
		<h2 class="text-2xl font-medium text-gray-700">Core Words</h2>
		{#if activeCategoryName}
			<ChevronRight class="size-6 text-gray-400" />
			<span class="text-2xl font-medium text-blue-600">{activeCategoryName}</span>
		{/if}
	</div>
	
	<div class="custom-scrollbar flex-1 overflow-y-auto pr-2">
		{#each categories as category, i}
			{@const isExpanded = expandedCategory === category.id}
			<div
				class="mb-4 transition-all duration-300 ease-out"
				class:expanded={isExpanded}
				transition:slide={{duration: 300, easing: quintOut}}
			>
				{#if !expandedCategory || isExpanded}
					<div class="flex w-full items-center gap-6">
						<!-- Category button -->
						<button
							on:click={() => toggleCategory(category.id)}
							class="category-button flex shrink-0 items-center justify-center rounded-xl {getBgColor(i)} p-4 font-medium shadow-sm transition-all hover:shadow-md hover:brightness-105"
						>
							{category.name}
						</button>

						<!-- Scrollable words container -->
						{#if !isExpanded}
							<div class="custom-scrollbar flex gap-4 overflow-x-auto pb-4">
								{#each category.words as word}
									<div class="word-tile flex shrink-0 items-center justify-center rounded-xl bg-white p-4 text-base shadow-sm">
										{word}
									</div>
								{/each}
							</div>
						{/if}
					</div>
					
					<!-- Expanded view -->
					{#if isExpanded}
						<div 
							class="mt-4 grid grid-cols-5 gap-6 rounded-xl bg-white p-6 shadow-inner"
							transition:slide={{duration: 300, easing: quintOut}}
						>
							{#each category.words as word}
								<div class="expanded-word-tile flex items-center justify-center rounded-xl {getBgColor(i)} p-4 text-xl font-medium shadow-sm hover:brightness-105">
									{word}
								</div>
							{/each}
						</div>
					{/if}
				{/if}
			</div>
		{/each}
	</div>
</div>

<style>
	/* CSS Variables for easy customization */
	.core-words-container {
		--category-button-size: 5rem;
		--word-tile-size: 4rem;
		--expanded-word-tile-size: 6rem;
		--gap-size: 1.5rem;
		--border-radius: 0.75rem;
	}

	/* Category button sizing */
	.category-button {
		width: var(--category-button-size);
		height: var(--category-button-size);
	}

	/* Word tile sizing */
	.word-tile {
		width: var(--word-tile-size);
		height: var(--word-tile-size);
	}

	/* Expanded word tile sizing */
	.expanded-word-tile {
		height: var(--expanded-word-tile-size);
	}

	/* Custom scrollbar styling */
	.custom-scrollbar {
		scrollbar-width: thin;
		scrollbar-color: #CBD5E1 #F1F5F9;
	}

	.custom-scrollbar::-webkit-scrollbar {
		width: 0.5rem;
		height: 0.5rem;
	}

	.custom-scrollbar::-webkit-scrollbar-track {
		background: #F1F5F9;
		border-radius: 0.25rem;
	}

	.custom-scrollbar::-webkit-scrollbar-thumb {
		background-color: #CBD5E1;
		border-radius: 0.25rem;
		border: 2px solid #F1F5F9;
	}

	.custom-scrollbar::-webkit-scrollbar-thumb:hover {
		background-color: #94A3B8;
	}
</style>
