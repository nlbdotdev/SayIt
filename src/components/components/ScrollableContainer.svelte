<script lang="ts">
    import { onDestroy, onMount } from 'svelte';
    import { MoveVertical, MoveHorizontal } from 'lucide-svelte';
    import { scrollbarsVisible } from '$lib/stores/layoutStore';
    export let direction: 'horizontal' | 'vertical' = 'vertical';
    export let scrollbarPosition: 'left' | 'right' | 'top' | 'bottom' = direction === 'vertical' ? 'right' : 'bottom';

    // Scrollbar customization
    export let scrollbarSize = '1.5rem';        // Width/height of scrollbar
    export let scrollbarSpacing = '0.25rem';    // Space from edge
    export let scrollbarMinThumbSize = 60;      // Minimum thumb size in pixels
    export let scrollbarBorderRadius = '0.5rem'; // Border radius of scrollbar
    export let scrollbarPadding = '2.5rem';    // Padding between content and scrollbar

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

    // Export the scrollTo method for external use
    export function scrollToElement(element: HTMLElement, options: { behavior?: ScrollBehavior, block?: ScrollLogicalPosition } = {}) {
        if (!contentContainer || !element) return;

        const elementRect = element.getBoundingClientRect();
        const containerRect = contentContainer.getBoundingClientRect();
        const relativeTop = elementRect.top - containerRect.top + contentContainer.scrollTop;

        if (options.behavior === 'smooth') {
            const startPosition = contentContainer.scrollTop;
            const distance = relativeTop - startPosition;
            const duration = 300; // Match the slide transition duration
            const startTime = performance.now();

            function animate(currentTime: number) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Use easeOutQuint to match quintOut from Svelte
                const easeProgress = 1 - Math.pow(1 - progress, 5);
                
                contentContainer.scrollTop = startPosition + (distance * easeProgress);

                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    updateThumbPosition();
                }
            }

            requestAnimationFrame(animate);
        } else {
            contentContainer.scrollTop = relativeTop;
            updateThumbPosition();
        }
    }

    // Subscribe to scrollbarsVisible changes to trigger recalculation
    $: if ($scrollbarsVisible) {
        // Wait for next tick to ensure DOM is updated
        setTimeout(() => {
            updateThumbPosition();
            checkIfNeedsScrollbar();
        }, 0);
    }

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
        const isInteractiveElement = isInteractive(target);
        
        isDragging = true;
        hasMoved = false;
        dragStartTime = Date.now();
        startPos = direction === 'vertical' ? e.clientY : e.clientX;
        startScroll = direction === 'vertical' ? contentContainer.scrollTop : contentContainer.scrollLeft;
        
        // If it's an interactive element, prevent the drag start until we confirm it's a drag
        if (isInteractiveElement) {
            isDragging = false;
        }
        
        document.body.style.userSelect = 'none';
        document.addEventListener('mousemove', onContainerMouseMove);
        document.addEventListener('mouseup', onContainerMouseUp);
    }

    function onContainerMouseMove(e: MouseEvent) {
        if (isThumbDragging) return;

        const delta = direction === 'vertical' 
            ? startPos - e.clientY
            : startPos - e.clientX;

        const target = e.target as HTMLElement;
        const isInteractiveElement = isInteractive(target);

        // For interactive elements, require more movement before starting drag
        const moveThreshold = isInteractiveElement ? 15 : 5;

        // Only start dragging if mouse has moved more than threshold
        if (!hasMoved && Math.abs(delta) > moveThreshold) {
            hasMoved = true;
            isDragging = true;
            e.preventDefault();
            
            // Once we confirm it's a drag on an interactive element, prevent its click
            if (isInteractiveElement) {
                const preventClick = (e: MouseEvent) => {
                    e.preventDefault();
                    e.stopPropagation();
                    target.removeEventListener('click', preventClick, true);
                };
                target.addEventListener('click', preventClick, true);
            }
        }

        if (hasMoved && isDragging) {
            if (direction === 'vertical') {
                contentContainer.scrollTop = startScroll + delta;
            } else {
                contentContainer.scrollLeft = startScroll + delta;
            }
            updateThumbPosition();
        }
    }

    function onContainerMouseUp(e: MouseEvent) {
        const target = e.target as HTMLElement;
        const isInteractiveElement = isInteractive(target);

        // If it's a quick click without movement on an interactive element, let it through
        if (!hasMoved && isInteractiveElement) {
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
            scrollbarMinThumbSize // Minimum thumb size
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

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<div 
    class="scroll-container relative h-full w-full overflow-hidden"
    role="region"
    aria-label="Scrollable content"
    class:cursor-grab={!isDragging}
    class:cursor-grabbing={isDragging && hasMoved}
    class:has-scrollbar={needsScrollbar}
    data-direction={direction}
    data-position={scrollbarPosition}
    style="--scrollbar-padding-default: {scrollbarPadding}"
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
    {#if needsScrollbar && $scrollbarsVisible}
        {#if direction === 'vertical'}
            <div 
                bind:this={scrollTrack}
                role="presentation"
                class="absolute bg-gray-100 rounded-xl custom-scrollbar"
                class:left-2={scrollbarPosition === 'left'}
                class:right-2={scrollbarPosition === 'right'}
                style="
                    top: {scrollbarSpacing}; 
                    bottom: {scrollbarSpacing}; 
                    width: {scrollbarSize};
                    border-radius: {scrollbarBorderRadius};
                "
            >
                <div
                    bind:this={scrollThumb}
                    role="presentation"
                    on:mousedown|stopPropagation={onThumbMouseDown}
                    class="absolute w-full bg-white rounded-xl cursor-pointer shadow-md flex items-center justify-center"
                    class:shadow-lg={isThumbDragging}
                    class:bg-gray-50={isThumbDragging}
                    style="border-radius: {scrollbarBorderRadius};"
                >
                    <MoveVertical class="size-5 text-gray-400" />
                </div>
            </div>
        {:else}
            <div 
                bind:this={scrollTrack}
                role="presentation"
                class="absolute bg-gray-100 rounded-xl custom-scrollbar"
                class:top-2={scrollbarPosition === 'top'}
                class:bottom-2={scrollbarPosition === 'bottom'}
                style="
                    left: {scrollbarSpacing}; 
                    right: {scrollbarSpacing}; 
                    height: {scrollbarSize};
                    border-radius: {scrollbarBorderRadius};
                "
            >
                <div
                    bind:this={scrollThumb}
                    role="presentation"
                    on:mousedown|stopPropagation={onThumbMouseDown}
                    class="absolute h-full bg-white rounded-xl cursor-pointer shadow-md flex items-center justify-center"
                    class:shadow-lg={isThumbDragging}
                    class:bg-gray-50={isThumbDragging}
                    style="border-radius: {scrollbarBorderRadius};"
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

    /* Only apply padding when scrollbar is needed AND visible */
    :global(.scroll-container.has-scrollbar[data-direction="vertical"][data-position="right"]) {
        padding-right: 0;
    }

    :global(.scroll-container.has-scrollbar[data-direction="vertical"][data-position="left"]) {
        padding-left: 0;
    }

    :global(.scroll-container.has-scrollbar[data-direction="horizontal"][data-position="bottom"]) {
        padding-bottom: 0;
    }

    :global(.scroll-container.has-scrollbar[data-direction="horizontal"][data-position="top"]) {
        padding-top: 0;
    }

    /* Apply padding only when scrollbar is visible */
    :global(.scroll-container.has-scrollbar[data-direction="vertical"][data-position="right"]:has(.custom-scrollbar)) {
        padding-right: var(--scrollbar-padding, var(--scrollbar-padding-default));
    }

    :global(.scroll-container.has-scrollbar[data-direction="vertical"][data-position="left"]:has(.custom-scrollbar)) {
        padding-left: var(--scrollbar-padding, var(--scrollbar-padding-default));
    }

    :global(.scroll-container.has-scrollbar[data-direction="horizontal"][data-position="bottom"]:has(.custom-scrollbar)) {
        padding-bottom: var(--scrollbar-padding, var(--scrollbar-padding-default));
    }

    :global(.scroll-container.has-scrollbar[data-direction="horizontal"][data-position="top"]:has(.custom-scrollbar)) {
        padding-top: var(--scrollbar-padding, var(--scrollbar-padding-default));
    }

    /* Only apply grabbing cursor to non-interactive elements when actually dragging */
    .cursor-grabbing :not(button):not(a):not(input):not([role="button"]) {
        cursor: grabbing !important;
    }

    .cursor-grab :not(button):not(a):not(input):not([role="button"]) {
        cursor: grab;
    }
</style> 