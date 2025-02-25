<script lang="ts">
	import { slide } from 'svelte/transition';
	import { quintOut } from 'svelte/easing';
	import type { CoreWordCategory } from '$lib/data/core-words';
	import ScrollableContainer from '../components/ScrollableContainer.svelte';
	import WordButton from '../components/WordButton.svelte';

	export let category: CoreWordCategory;
	export let isExpanded: boolean;
	export let bgColor: string;
	export let onToggle: () => void;
</script>

<div class="flex w-full gap-4">
	<!-- Category button -->
	<button
		on:click={onToggle}
		class="flex h-18 min-w-36 items-center justify-center gap-3 rounded-xl {bgColor} p-4 font-medium 
		shadow-sm transition-all duration-200 cursor-pointer select-none
		hover:scale-105 hover:shadow-md
		active:scale-95 active:brightness-95"
	>
    <div class="flex items-center gap-3 ju
        <div>{" "}</div>stify-end">	
		<span class="text-2xl">{category.emoji}</span>
		<div>{category.name}</div>
        </div>
	</button>

	<!-- Words container -->
	{#if !isExpanded}
		<ScrollableContainer direction="horizontal">
			<div class="flex gap-2">
				{#each Object.entries(category.words) as [word, emoji]}
						<WordButton {word} {emoji} size="sm" />
				{/each}
			</div>
		</ScrollableContainer>
	{:else}
		<div 
			class="grid flex-1 auto-rows-fr grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] gap-5 rounded-xl bg-white px-8 py-6 shadow-inner"
			transition:slide={{duration: 300, easing: quintOut}}
		>
			{#each Object.entries(category.words) as [word, emoji]}
				<div class="p-2">
					<WordButton {word} {emoji} size="lg" />
				</div>
			{/each}
		</div>
	{/if}
</div> 