<script lang="ts">
	import ScrollableContainer from '../components/ScrollableContainer.svelte';
	import Stack from '../components/Stack.svelte';
</script>

<Stack>
	<Stack direction="column" spacing={4}>
		<Stack direction="row" spacing={4} grow>
			<ScrollableContainer direction="vertical" scrollbarPosition="right">
				<div class="flex flex-col gap-4 p-4">
					{#each Array(10) as _, i}
						<div
							class="flex aspect-video w-full items-center justify-center rounded-lg bg-gray-200 font-medium text-gray-700"
						>
							Square {i + 1}
						</div>
					{/each}
				</div>
			</ScrollableContainer>

			<ScrollableContainer direction="vertical" scrollbarPosition="left">
				<div class="flex flex-col gap-4 p-4">
					{#each Array(10) as _, i}
						<div
							class="flex aspect-video w-full items-center justify-center rounded-lg bg-gray-200 font-medium text-gray-700"
						>
							Square {i + 1}
						</div>
					{/each}
				</div>
			</ScrollableContainer>
		</Stack>

		<Stack direction="column" spacing={4} grow>
			<ScrollableContainer direction="horizontal" scrollbarPosition="bottom">
				<div class="flex gap-4 p-4">
					{#each Array(10) as _, i}
						<div
							class="flex aspect-video h-full items-center justify-center rounded-lg bg-gray-200 font-medium text-gray-700 shrink-0"
						>
							Square {i + 1}
						</div>
					{/each}
				<div
					class="flex aspect-video h-full items-center justify-center rounded-lg bg-gray-200 font-medium text-gray-700 shrink-0 z-20"
					on:click={() => this.classList.toggle('bg-blue-500')}
				>
					Click Me
				</div>
				<div
					class="flex aspect-video h-full items-center justify-center rounded-lg bg-gray-200 font-medium text-gray-700 shrink-0 cursor-crosshair hover:bg-blue-500"
					on:click={() => console.log('Square clicked')}
				>
					Click Me
				</div>
				</div>
			<button on:click={() => console.log('Button clicked')}>Click Me</button>
			</ScrollableContainer>

			<ScrollableContainer direction="horizontal" scrollbarPosition="top">
				<div class="flex gap-4 p-4">
					{#each Array(10) as _, i}
						<div
							class="flex aspect-video h-full items-center justify-center rounded-lg bg-gray-200 font-medium text-gray-700 shrink-0"
						>
							Square {i + 1}
						</div>
					{/each}
				</div>
			</ScrollableContainer>
		</Stack>
	</Stack>
</Stack>
