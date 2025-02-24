<script lang="ts">
	import { PaneGroup, Pane, PaneResizer } from "paneforge";
	// Assuming you have a dots icon - you'll need to import it or create one
    import {GripVertical, GripHorizontal} from 'lucide-svelte';
</script>

<main class="h-screen w-full bg-gray-100 p-4">
	<PaneGroup direction="vertical" class="h-full">
		<!-- Message Display Box -->
		<Pane defaultSize={12.5}>
			<div class="flex h-full items-center justify-center rounded-lg bg-blue-100 p-4 shadow">
				<div class="text-2xl">Message Box</div>
			</div>
		</Pane>
		
		<PaneResizer class="relative flex h-2 items-center justify-center bg-background">
			<div class="z-10 flex h-5 w-7 items-center justify-center rounded-sm border bg-white">  
				<GripVertical class="size-4 text-black" />
			</div>
		</PaneResizer>
		
		<!-- Predictive Phrases -->
		<Pane defaultSize={12.5}>
			<div class="flex h-full items-center justify-center rounded-lg bg-purple-100 p-4 shadow">
				<div class="text-2xl">Predictive Phrases</div>
			</div>
		</Pane>
		
		<PaneResizer class="relative flex h-2 items-center justify-center bg-background">
			<div class="z-10 flex h-5 w-7 items-center justify-center rounded-sm border bg-white">
				<GripHorizontal class="size-4 text-black" />
			</div>
		</PaneResizer>
		
		<!-- Bottom Section -->
		<Pane defaultSize={75}>
			<PaneGroup direction="horizontal" class="h-full">
				<!-- Core Words -->
				<Pane defaultSize={50}>
					<div class="flex h-full items-center justify-center rounded-lg bg-yellow-100 p-4 shadow">
						<div class="text-2xl">Core Words</div>
					</div>
				</Pane>
				
				<PaneResizer class="relative flex w-2 items-center justify-center bg-background">
					<div class="z-10 flex h-7 w-5 items-center justify-center rounded-sm border bg-white">
						<GripHorizontal class="size-4 text-black" />
					</div>
				</PaneResizer>
				
				<!-- Predictive Words -->
				<Pane defaultSize={50}>
					<div class="flex h-full items-center justify-center rounded-lg bg-green-100 p-4 shadow">
						<div class="text-2xl">Predictive Words</div>
					</div>
				</Pane>
			</PaneGroup>
		</Pane>
	</PaneGroup>
</main>

<style>
	.app-container {
		font-family: Arial, sans-serif;
	}
</style>
