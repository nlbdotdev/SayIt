<script lang="ts">
	import { slide } from 'svelte/transition';
	import { quintOut } from 'svelte/easing';
	import { ChevronRight } from 'lucide-svelte';

	// Size configurations (in tailwind spacing units)
	const SIZE_CATEGORY_BUTTON = 20;
	const SIZE_WORD_TILE = 16;
	const SIZE_EXPANDED_TILE = 24;
	const SIZE_GAP = 6;

	// Sample data structure for core words categories
	const categories = [
		{
			id: 1,
			name: 'Actions',
			words: [
				'run', 'jump', 'eat', 'sleep', 'play', 'write', 'read', 'sing', 'dance', 'walk',
				'swim', 'draw', 'laugh', 'cry', 'talk', 'think', 'build', 'cook', 'paint', 'climb',
				'skip', 'crawl', 'throw', 'catch', 'push', 'pull', 'kick', 'hug', 'smile', 'wave'
			]
		},
		{
			id: 2,
			name: 'Feelings',
			words: [
				'happy', 'sad', 'angry', 'excited', 'tired', 'scared', 'proud', 'calm', 'worried', 'loved',
				'nervous', 'brave', 'silly', 'confused', 'peaceful', 'grumpy', 'surprised', 'shy', 'confident', 'grateful',
				'frustrated', 'curious', 'jealous', 'content', 'eager', 'lonely', 'cheerful', 'bored', 'hopeful', 'amazed'
			]
		},
		{
			id: 3,
			name: 'Objects',
			words: [
				'book', 'ball', 'toy', 'phone', 'chair', 'table', 'car', 'house', 'tree', 'food',
				'pencil', 'computer', 'clock', 'bed', 'door', 'window', 'cup', 'plate', 'shoe', 'hat',
				'camera', 'glasses', 'key', 'lamp', 'mirror', 'brush', 'bottle', 'box', 'flower', 'picture'
			]
		},
		{
			id: 4,
			name: 'People',
			words: [
				'mom', 'dad', 'friend', 'teacher', 'doctor', 'sister', 'brother', 'baby', 'family', 'helper',
				'grandma', 'grandpa', 'cousin', 'uncle', 'aunt', 'neighbor', 'student', 'nurse', 'chef', 'driver',
				'artist', 'musician', 'dentist', 'farmer', 'police', 'firefighter', 'coach', 'scientist', 'pilot', 'worker'
			]
		},
		{
			id: 5,
			name: 'Places',
			words: [
				'home', 'school', 'park', 'store', 'hospital', 'beach', 'zoo', 'library', 'garden', 'restaurant',
				'museum', 'playground', 'farm', 'airport', 'theater', 'gym', 'pool', 'office', 'church', 'mall',
				'bakery', 'cafe', 'forest', 'mountain', 'river', 'castle', 'stadium', 'market', 'hotel', 'station'
			]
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

<div class="flex h-full w-full flex-col overflow-hidden rounded-lg bg-gray-50 p-6 shadow-sm">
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
							class="flex h-{SIZE_CATEGORY_BUTTON} w-{SIZE_CATEGORY_BUTTON} shrink-0 items-center justify-center rounded-xl {getBgColor(i)} p-4 font-medium shadow-sm transition-all hover:shadow-md hover:brightness-105"
						>
							{category.name}
						</button>

						<!-- Scrollable words container -->
						{#if !isExpanded}
							<div class="custom-scrollbar flex gap-{SIZE_GAP} overflow-x-auto pb-4">
								{#each category.words as word}
									<div class="flex h-{SIZE_WORD_TILE} w-{SIZE_WORD_TILE} shrink-0 items-center justify-center rounded-xl bg-white p-4 text-base shadow-sm">
										{word}
									</div>
								{/each}
							</div>
						{/if}
					</div>
					
					<!-- Expanded view -->
					{#if isExpanded}
						<div 
							class="mt-4 grid grid-cols-5 gap-{SIZE_GAP} rounded-xl bg-white p-6 shadow-inner"
							transition:slide={{duration: 300, easing: quintOut}}
						>
							{#each category.words as word}
								<div class="flex h-{SIZE_EXPANDED_TILE} items-center justify-center rounded-xl {getBgColor(i)} p-4 text-xl font-medium shadow-sm hover:brightness-105">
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
