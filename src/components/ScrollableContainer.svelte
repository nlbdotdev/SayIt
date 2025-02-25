<script lang="ts">
    import { onDestroy, onMount } from 'svelte';
    import { MoveVertical, MoveHorizontal } from 'lucide-svelte';
    export let direction: 'horizontal' | 'vertical' = 'vertical';
    export let scrollbarPosition: 'left' | 'right' | 'top' | 'bottom' = direction === 'vertical' ? 'right' : 'bottom';

    let contentContainer: HTMLElement;
    let scrollTrack: HTMLElement;
    let scrollThumb: HTMLElement;
    let isDragging = false;
    let isThumbDragging = false;
    let startPos = 0;
    let startScroll = 0;
    let resizeObserver: ResizeObserver;
    let dragStartTime = 0;
    let hasMoved = false;
    let needsScrollbar = false;

    onMount(() => {
        resizeObserver = new ResizeObserver(() => {
            updateThumbPosition();
            checkIfNeedsScrollbar();
        });

        if (contentContainer) {
            resizeObserver.observe(contentContainer);
            contentContainer.addEventListener('scroll', updateThumbPosition);
            window.addEventListener('resize', updateThumbPosition);
            setTimeout(() => {
                updateThumbPosition();
                checkIfNeedsScrollbar();
            }, 0);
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

    function checkIfNeedsScrollbar() {
        if (!contentContainer) return;
        
        if (direction === 'vertical') {
            needsScrollbar = contentContainer.scrollHeight > contentContainer.clientHeight;
        } else {
            needsScrollbar = contentContainer.scrollWidth > contentContainer.clientWidth;
        }
    }

    function isInteractive(element: HTMLElement): boolean {
        const interactiveTags = ['BUTTON', 'A', 'INPUT', 'SELECT', 'TEXTAREA'];
        const interactiveRoles = ['button', 'link', 'checkbox', 'radio', 'switch', 'option'];
        
        let current: HTMLElement | null = element;
        while (current && current !== contentContainer) {
            if (
                interactiveTags.includes(current.tagName) ||
                interactiveRoles.includes(current.getAttribute('role') || '') ||
                current === scrollThumb ||
                current.hasAttribute('on:click')
            ) {
                return true;
            }
            current = current.parentElement;
        }
        return false;
    }

    function onContainerMouseDown(e: MouseEvent) {
        const target = e.target as HTMLElement;
        if (isInteractive(target)) return;

        isDragging = true;
        hasMoved = false;
        dragStartTime = Date.now();
        startPos = direction === 'vertical' ? e.clientY : e.clientX;
        startScroll = direction === 'vertical' ? contentContainer.scrollTop : contentContainer.scrollLeft;
        
        document.body.style.userSelect = 'none';
        document.addEventListener('mousemove', onContainerMouseMove);
        document.addEventListener('mouseup', onContainerMouseUp);
    }

    function onContainerMouseMove(e: MouseEvent) {
        if (!isDragging || isThumbDragging) return;

        const delta = direction === 'vertical' 
            ? startPos - e.clientY
            : startPos - e.clientX;

        // Only start dragging if mouse has moved more than 5px
        if (!hasMoved && Math.abs(delta) > 5) {
            hasMoved = true;
            e.preventDefault();
        }

        if (hasMoved) {
            if (direction === 'vertical') {
                contentContainer.scrollTop = startScroll + delta;
            } else {
                contentContainer.scrollLeft = startScroll + delta;
            }
            updateThumbPosition();
        }
    }

    function onContainerMouseUp(e: MouseEvent) {
        // If it's a quick click without movement, let it propagate
        if (!hasMoved && (Date.now() - dragStartTime < 200)) {
            isDragging = false;
            document.body.style.userSelect = '';
            document.removeEventListener('mousemove', onContainerMouseMove);
            document.removeEventListener('mouseup', onContainerMouseUp);
            return;
        }

        if (hasMoved) {
            e.preventDefault();
            e.stopPropagation();
        }

        isDragging = false;
        document.body.style.userSelect = '';
        document.removeEventListener('mousemove', onContainerMouseMove);
        document.removeEventListener('mouseup', onContainerMouseUp);
    }

    function onThumbMouseDown(e: MouseEvent) {
        e.stopPropagation();
        isThumbDragging = true;
        isDragging = true;
        startPos = direction === 'vertical' ? e.clientY : e.clientX;
        startScroll = direction === 'vertical' ? contentContainer.scrollTop : contentContainer.scrollLeft;
        
        document.body.style.userSelect = 'none';
        document.addEventListener('mousemove', onThumbMouseMove);
        document.addEventListener('mouseup', onThumbMouseUp);
    }

    function onThumbMouseMove(e: MouseEvent) {
        if (!isThumbDragging) return;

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

        updateThumbPosition();
    }

    function onThumbMouseUp() {
        isThumbDragging = false;
        isDragging = false;
        document.body.style.userSelect = '';
        document.removeEventListener('mousemove', onThumbMouseMove);
        document.removeEventListener('mouseup', onThumbMouseUp);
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

        // Check if scrollbar is needed
        checkIfNeedsScrollbar();
    }
</script>

<div 
    class="scroll-container relative h-full w-full overflow-hidden"
    class:cursor-grab={!isDragging}
    class:cursor-grabbing={isDragging && hasMoved}
    class:has-scrollbar={needsScrollbar}
    data-direction={direction}
    data-position={scrollbarPosition}
    on:mousedown={onContainerMouseDown}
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
    {#if needsScrollbar}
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
                    on:mousedown|stopPropagation={onThumbMouseDown}
                    class="absolute w-full bg-white rounded-xl cursor-pointer shadow-md flex items-center justify-center"
                    class:shadow-lg={isThumbDragging}
                    class:bg-gray-50={isThumbDragging}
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
                    on:mousedown|stopPropagation={onThumbMouseDown}
                    class="absolute h-full bg-white rounded-xl cursor-pointer shadow-md flex items-center justify-center"
                    class:shadow-lg={isThumbDragging}
                    class:bg-gray-50={isThumbDragging}
                >
                    <MoveHorizontal class="size-5 text-gray-400" />
                </div>
            </div>
        {/if}
    {/if}
</div>

<style>
    /* Hide default scrollbars */
    .scroll-container ::-webkit-scrollbar {
        display: none;
    }

    /* Only apply padding when scrollbar is needed */
    :global(.scroll-container.has-scrollbar[data-direction="vertical"][data-position="right"]) {
        padding-right: 48px;
    }

    :global(.scroll-container.has-scrollbar[data-direction="vertical"][data-position="left"]) {
        padding-left: 48px;
    }

    :global(.scroll-container.has-scrollbar[data-direction="horizontal"][data-position="bottom"]) {
        padding-bottom: 48px;
    }

    :global(.scroll-container.has-scrollbar[data-direction="horizontal"][data-position="top"]) {
        padding-top: 48px;
    }

    /* Only apply grabbing cursor to non-interactive elements when actually dragging */
    .cursor-grabbing :not(button):not(a):not(input):not([role="button"]) {
        cursor: grabbing !important;
    }

    .cursor-grab :not(button):not(a):not(input):not([role="button"]) {
        cursor: grab;
    }
</style> 