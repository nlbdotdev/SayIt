<script lang="ts">
	import ScrollableContainer from '../components/ScrollableContainer.svelte';
	import Stack from '../components/Stack.svelte';
	import WordButton from '../components/WordButton.svelte';
	import { predictivePhrases, isLoading } from '$lib/stores/predictivePhraseStore';
	import { Loader2 } from 'lucide-svelte';

	$: console.log('Predictive phrases:', $predictivePhrases);
</script>

<Stack direction="column" class="h-full w-full bg-purple-50 p-4 rounded-lg shadow-sm">
	<h2 class="text-xl text-gray-700 font-medium mb-4">Predictive Words</h2>
	
	<ScrollableContainer direction="vertical" class="flex-1">
		{#if $isLoading}
			<div class="flex h-full items-center justify-center">
				<Loader2 class="size-8 text-blue-500 animate-spin" />
			</div>
		{:else}
			<div class="flex flex-wrap gap-4 p-4">
				{#each $predictivePhrases as phrase}
					<WordButton word={phrase} emoji="💬" size="md" />
				{/each}
			</div>
		{/if}
	</ScrollableContainer>
</Stack>