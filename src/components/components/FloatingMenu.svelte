<script lang="ts">
    import { Settings } from 'lucide-svelte';
    import { layoutAdjustmentsEnabled, scrollbarsVisible } from '$lib/stores/layoutStore';
    import { fade, fly } from 'svelte/transition';
    import { onMount } from 'svelte';

    let isOpen = false;
    let closeTimeout: NodeJS.Timeout;

    function toggleMenu() {
        isOpen = !isOpen;
        if (isOpen) {
            // Clear any existing timeout
            if (closeTimeout) clearTimeout(closeTimeout);
            // Set new timeout
            closeTimeout = setTimeout(() => {
                isOpen = false;
            }, 10000);
        } else {
            if (closeTimeout) clearTimeout(closeTimeout);
        }
    }

    // Cleanup on component destroy
    onMount(() => {
        return () => {
            if (closeTimeout) clearTimeout(closeTimeout);
        };
    });
</script>

<div class="fixed bottom-4 right-4 z-50">
    <button
        on:click={toggleMenu}
        class="p-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 {isOpen ? 'bg-gray-200' : 'bg-white'}"
    >
        <Settings class="size-6 {isOpen ? 'text-blue-600' : 'text-gray-600'}" />
    </button>

    {#if isOpen}
        <div
            class="absolute bottom-14 right-0 bg-white rounded-lg shadow-xl p-4 min-w-[200px]"
            transition:fly={{ y: 20, duration: 200 }}
        >
            <div class="flex items-center justify-between gap-4">
                <span class="text-sm text-gray-700">Layout Adjustments</span>
                <label class="relative inline-flex items-center cursor-pointer">
                    <input
                        type="checkbox"
                        bind:checked={$layoutAdjustmentsEnabled}
                        class="sr-only peer"
                    >
                    <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                </label>
            </div>

            <div class="flex items-center justify-between gap-4 mt-3">
                <span class="text-sm text-gray-700">Show Scrollbars</span>
                <label class="relative inline-flex items-center cursor-pointer">
                    <input
                        type="checkbox"
                        bind:checked={$scrollbarsVisible}
                        class="sr-only peer"
                    >
                    <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                </label>
            </div>
        </div>
    {/if}
</div> 