<script lang="ts">
    import { PaneResizer } from "paneforge";
    import { GripVertical, GripHorizontal } from 'lucide-svelte';

    export let orientation: 'horizontal' | 'vertical' = 'horizontal';
</script>

<PaneResizer class="relative flex {orientation === 'horizontal' ? 'h-3' : 'w-3'} items-center justify-center bg-background">
    <div class="z-10 flex {orientation === 'horizontal' ? 'h-5 w-7' : 'h-7 w-5'} items-center justify-center bg-white rounded-lg p-1">
        {#if orientation === 'horizontal'}
            <GripHorizontal class="size-6 text-black" />
        {:else}
            <GripVertical  class="size-6 text-black" />
        {/if}
    </div>
</PaneResizer> 