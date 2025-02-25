<script lang="ts">
	import { X, ArrowLeft, Volume2 } from 'lucide-svelte';
	import { messageStore } from '$lib/stores/messageStore';
	import { predictivePhrases, fetchPredictivePhrases } from '$lib/stores/predictivePhraseStore';

	// Watch the message store directly instead of the derived userText
	$: if ($messageStore.words.length > 0) {
		const text = $messageStore.words.join(' ');
		if (text.trim() !== '') {
			console.log('Triggering fetch for:', text);
			fetchPredictivePhrases(text);
		}
	}

	// Keep userText as a derived value for display purposes only
	$: userText = $messageStore.words.join(' ');
</script>

<div class="flex h-full w-full gap-4 rounded-lg bg-blue-50 p-4 shadow-sm">
	<!-- Speak button -->
	<button
		on:click={() => messageStore.speak()}
		class="flex w-24 flex-col items-center justify-center gap-2 rounded-full bg-blue-500 px-6 text-white
        transition-colors duration-200 hover:bg-blue-600 active:bg-blue-700"
	>
		<Volume2 class="size-6" />
		<span>Speak</span>
	</button>

	<!-- Message display area -->
	<div class="flex-1 overflow-y-auto rounded-lg bg-white p-4">
		<p class="text-2xl break-words text-gray-700">
			{userText || 'Start selecting words...'}
		</p>
	</div>

	<!-- Control buttons -->
	<div class="flex gap-2">
		<!-- Back button -->
		<button
			on:click={() => messageStore.removeLastWord()}
			class="flex w-24 flex-col items-center justify-center gap-2 rounded-full bg-amber-400 px-6
            text-white transition-colors duration-200 hover:bg-amber-500 active:bg-amber-600"
			disabled={$messageStore.words.length === 0}
		>
			<ArrowLeft class="size-6" />
			<span>Back</span>
		</button>

		<!-- Clear button -->
		<button
			on:click={() => messageStore.clearMessage()}
			class="flex w-24 flex-col items-center justify-center gap-2 rounded-full bg-rose-500 px-6
            text-white transition-colors duration-200 hover:bg-rose-600 active:bg-rose-700"
			disabled={$messageStore.words.length === 0}
		>
			<X class="size-6" />
			<span>Clear</span>
		</button>
	</div>
</div>

<!-- Predictions list -->
<ul>
	{#each $predictivePhrases as word}
		<li>{word}</li>
	{/each}
</ul>
