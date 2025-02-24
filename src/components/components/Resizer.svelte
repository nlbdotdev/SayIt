<script lang="ts">
    import { PaneResizer } from "paneforge";
    import { GripVertical, GripHorizontal } from 'lucide-svelte';
    import { layoutAdjustmentsEnabled } from '$lib/stores/layoutStore';

    export let orientation: 'horizontal' | 'vertical' = 'horizontal';
</script>

{#if $layoutAdjustmentsEnabled}
    <PaneResizer class="relative flex {orientation === 'horizontal' ? 'h-3' : 'w-3'} items-center justify-center bg-gray-100">
        <div class="z-10 flex {orientation === 'horizontal' ? 'h-5 w-7' : 'h-7 w-5'} items-center justify-center bg-white rounded-md shadow-md hover:shadow-lg transition-shadow duration-200 p-1">
            {#if orientation === 'horizontal'}
                <GripHorizontal class="size-5 text-gray-400" />
            {:else}
                <GripVertical class="size-5 text-gray-400" />
            {/if}
        </div>
    </PaneResizer>
{/if} 