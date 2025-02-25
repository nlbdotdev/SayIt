<script lang="ts">
    import { messageStore } from '$lib/stores/messageStore';

    export let word: string;
    export let emoji: string;
    export let size: 'sm' | 'md' | 'lg' = 'md';

    const sizeClasses = {
        sm: 'min-h-[4.5rem] min-w-[4.5rem] text-sm',
        md: 'min-h-[6rem] min-w-[6rem] text-base',
        lg: 'min-h-[7.5rem] min-w-[7.5rem] text-lg'
    };

    const emojiSizeClasses = {
        sm: 'text-2xl',
        md: 'text-3xl',
        lg: 'text-4xl'
    };

    function handleClick() {
        messageStore.addWord(word);
    }
</script>

<button
    on:click={handleClick}
    class="group flex aspect-square flex-col items-center justify-center gap-1.5 rounded-lg bg-white p-2
    transition-all duration-200 ease-out cursor-pointer select-none
    hover:bg-blue-50
    active:bg-blue-100 active:translate-y-[1px]
    {sizeClasses[size]}"
>
    <span 
        class="block transition-transform duration-200 ease-out group-hover:scale-125 {emojiSizeClasses[size]}"
    >{emoji}</span>
    <span class="text-center text-gray-700 group-hover:text-gray-900 line-clamp-2">{word}</span>
</button>

<style>
    button {
        backface-visibility: hidden;
        transform: translateZ(0);
        -webkit-font-smoothing: subpixel-antialiased;
        will-change: transform;
    }
</style>