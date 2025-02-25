<script lang="ts">
    import { onDestroy, onMount } from 'svelte';
    import { MoveVertical, MoveHorizontal } from 'lucide-svelte';
    export let direction: 'horizontal' | 'vertical' = 'vertical';
    export let scrollbarPosition: 'left' | 'right' | 'top' | 'bottom' = direction === 'vertical' ? 'right' : 'bottom';

    let contentContainer: HTMLElement;
    let scrollTrack: HTMLElement;
    let scrollThumb: HTMLElement;
    let isDragging = false;
    let startPos = 0;
    let startScroll = 0;
    let resizeObserver: ResizeObserver;

    onMount(() => {
        // Create resize observer to watch for container size changes
        resizeObserver = new ResizeObserver(() => {
            updateThumbPosition();
        });

        if (contentContainer) {
            resizeObserver.observe(contentContainer);
            contentContainer.addEventListener('scroll', updateThumbPosition);
            window.addEventListener('resize', updateThumbPosition);
            
            // Initial update
            setTimeout(updateThumbPosition, 0);
        }
    });

    onDestroy(() => {
        if (contentContainer) {
            resizeObserver?.unobserve(contentContainer);
            resizeObserver?.disconnect();
            contentContainer.removeEventListener('scroll', updateThumbPosition);
            window.removeEventListener('resize', updateThumbPosition);
        }
    });

    function onMouseDown(e: MouseEvent) {
        isDragging = true;
        startPos = direction === 'vertical' ? e.clientY : e.clientX;
        startScroll = direction === 'vertical' ? contentContainer.scrollTop : contentContainer.scrollLeft;
        
        // Prevent text selection while dragging
        document.body.style.userSelect = 'none';
        
        // Add event listeners for drag and release
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
    }

    function onMouseMove(e: MouseEvent) {
        if (!isDragging) return;

        e.preventDefault();
        
        const delta = direction === 'vertical' 
            ? e.clientY - startPos
            : e.clientX - startPos;

        const trackSize = direction === 'vertical'
            ? scrollTrack.offsetHeight
            : scrollTrack.offsetWidth;

        const contentSize = direction === 'vertical'
            ? contentContainer.scrollHeight
            : contentContainer.scrollWidth;

        const viewportSize = direction === 'vertical'
            ? contentContainer.offsetHeight
            : contentContainer.offsetWidth;

        const scrollRatio = (contentSize - viewportSize) / (trackSize - (trackSize * viewportSize / contentSize));
        const newScroll = startScroll + (delta * scrollRatio);

        if (direction === 'vertical') {
            contentContainer.scrollTop = newScroll;
        } else {
            contentContainer.scrollLeft = newScroll;
        }

        // Update thumb position immediately for smoother dragging
        updateThumbPosition();
    }

    function onMouseUp() {
        isDragging = false;
        document.body.style.userSelect = '';
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
    }

    function updateThumbPosition() {
        if (!scrollThumb || !contentContainer || !scrollTrack) return;

        const contentSize = direction === 'vertical'
            ? contentContainer.scrollHeight
            : contentContainer.scrollWidth;

        const viewportSize = direction === 'vertical'
            ? contentContainer.offsetHeight
            : contentContainer.offsetWidth;

        const scrollPos = direction === 'vertical'
            ? contentContainer.scrollTop
            : contentContainer.scrollLeft;

        const trackSize = direction === 'vertical'
            ? scrollTrack.offsetHeight
            : scrollTrack.offsetWidth;

        // Calculate thumb size
        const thumbSize = Math.max(
            (viewportSize / contentSize) * trackSize,
            80 // Minimum thumb size
        );

        // Calculate thumb position
        const maxScroll = contentSize - viewportSize;
        const scrollRatio = maxScroll > 0 ? scrollPos / maxScroll : 0;
        const maxThumbPos = trackSize - thumbSize;
        const thumbPos = scrollRatio * maxThumbPos;

        if (direction === 'vertical') {
            scrollThumb.style.height = `${thumbSize}px`;
            scrollThumb.style.transform = `translateY(${thumbPos}px)`;
        } else {
            scrollThumb.style.width = `${thumbSize}px`;
            scrollThumb.style.transform = `translateX(${thumbPos}px)`;
        }
    }
</script>

<div 
    class="scroll-container relative h-full w-full overflow-hidden"
    data-direction={direction}
    data-position={scrollbarPosition}
>
    <!-- Main content container -->
    <div 
        bind:this={contentContainer}
        class="h-full w-full overflow-hidden"
        class:overflow-x-scroll={direction === 'horizontal'}
        class:overflow-y-scroll={direction === 'vertical'}
        style:scrollbar-width="none"
        style:-ms-overflow-style="none"
        style:-webkit-scrollbar-width="none"
    >
        <slot />
    </div>

    <!-- Custom scrollbar -->
    {#if direction === 'vertical'}
        <div 
            bind:this={scrollTrack}
            class="absolute w-8 bg-gray-100 rounded-xl"
            class:left-2={scrollbarPosition === 'left'}
            class:right-2={scrollbarPosition === 'right'}
            style="top: 4px; bottom: 4px;"
        >
            <div
                bind:this={scrollThumb}
                on:mousedown={onMouseDown}
                class="absolute w-full bg-white rounded-xl cursor-pointer shadow-md flex items-center justify-center"
                class:shadow-lg={isDragging}
                class:bg-gray-50={isDragging}
            >
                <MoveVertical class="size-5 text-gray-400" />
            </div>
        </div>
    {:else}
        <div 
            bind:this={scrollTrack}
            class="absolute h-8 bg-gray-100 rounded-xl"
            class:top-2={scrollbarPosition === 'top'}
            class:bottom-2={scrollbarPosition === 'bottom'}
            style="left: 4px; right: 4px;"
        >
            <div
                bind:this={scrollThumb}
                on:mousedown={onMouseDown}
                class="absolute h-full bg-white rounded-xl cursor-pointer shadow-md flex items-center justify-center"
                class:shadow-lg={isDragging}
                class:bg-gray-50={isDragging}
            >
                <MoveHorizontal class="size-5 text-gray-400" />
            </div>
        </div>
    {/if}
</div>

<style>
    /* Hide default scrollbars */
    .scroll-container ::-webkit-scrollbar {
        display: none;
    }

    /* Ensure content doesn't overlap scrollbars */
    .scroll-container {
        padding: var(--scrollbar-padding, 0px);
    }

    :global(.scroll-container[data-direction="vertical"][data-position="right"]) {
        padding-right: 48px;
    }

    :global(.scroll-container[data-direction="vertical"][data-position="left"]) {
        padding-left: 48px;
    }

    :global(.scroll-container[data-direction="horizontal"][data-position="bottom"]) {
        padding-bottom: 48px;
    }

    :global(.scroll-container[data-direction="horizontal"][data-position="top"]) {
        padding-top: 48px;
    }
</style> 