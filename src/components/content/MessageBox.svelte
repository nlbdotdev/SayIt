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

<div class="h-full w-full flex gap-4 bg-blue-50 p-4 rounded-lg shadow-sm">
    <!-- Speak button -->
    <button
        on:click={() => messageStore.speak()}
        class="flex flex-col items-center justify-center gap-2 px-6 w-24 bg-blue-500 text-white rounded-full
        hover:bg-blue-600 active:bg-blue-700 transition-colors duration-200"
    >
        <Volume2 class="size-6" />
        <span>Speak</span>
    </button>

    <!-- Message display area -->
    <div class="flex-1 bg-white rounded-lg p-4 overflow-y-auto">
        <p class="text-2xl text-gray-700 break-words">
            {userText || 'Start selecting words...'}
        </p>
    </div>

    <!-- Control buttons -->
    <div class="flex gap-2">
        <!-- Back button -->
        <button
            on:click={() => messageStore.removeLastWord()}
            class="flex flex-col items-center justify-center gap-2 px-6 w-24 bg-amber-400 rounded-full
            hover:bg-amber-500 active:bg-amber-600 transition-colors duration-200 text-white"
            disabled={$messageStore.words.length === 0}
        >
            <ArrowLeft class="size-6" />
            <span>Back</span>
        </button>

        <!-- Clear button -->
        <button
            on:click={() => messageStore.clearMessage()}
            class="flex flex-col items-center justify-center gap-2 px-6 w-24 bg-rose-500 rounded-full
            hover:bg-rose-600 active:bg-rose-700 transition-colors duration-200 text-white"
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