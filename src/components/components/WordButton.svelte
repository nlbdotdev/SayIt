<script lang="ts">
    export let word: string;
    export let emoji: string;
    export let size: 'sm' | 'md' | 'lg' = 'md';
    export let onClick: () => void = () => {};

    const sizeClasses = {
        sm: 'h-16 w-16 text-lg',
        md: 'h-24 w-24 text-xl',
        lg: 'h-32 w-32 text-2xl'
    };

    const emojiSizeClasses = {
        sm: 'text-2xl',
        md: 'text-3xl',
        lg: 'text-4xl'
    };
</script>

<button
    on:click={onClick}
    class="flex flex-col items-center justify-center gap-2 rounded-xl bg-white p-4 shadow-sm transition-all hover:shadow-md hover:brightness-105 {sizeClasses[size]}"
>
    <span class="block {emojiSizeClasses[size]}">{emoji}</span>
    <span class="text-center text-gray-700">{word}</span>
</button>