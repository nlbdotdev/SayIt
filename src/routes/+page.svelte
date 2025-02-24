<script lang="ts">
	import { PaneGroup, Pane, PaneResizer } from "paneforge";
    import Resizer from '../components/Resizer.svelte';
</script>

<main class="h-screen w-full bg-gray-100">
	<PaneGroup direction="vertical" style="height: calc(100%)" class="rounded-xl shadow-lg bg-gray-50" autoSaveId="MainPaneGroup">
		<!-- Message Display Box -->
		<Pane defaultSize={12.5} minSize={10} maxSize={20} class="rounded-lg">
			<div class="flex h-full items-center justify-center bg-blue-50 p-4 rounded-lg shadow-sm">
				<div class="text-2xl text-gray-700 font-medium">Message Box</div>
			</div>
		</Pane>
		<Resizer orientation="horizontal" />
		
		<!-- Predictive Phrases -->
		<Pane defaultSize={12.5} minSize={10} maxSize={20} class="h-full">
			<div class="flex h-full items-center justify-center bg-purple-50 p-4 rounded-lg shadow-sm">
				<div class="text-2xl text-gray-700 font-medium">Predictive Phrases</div>
			</div>
		</Pane>
		
        <Resizer orientation="horizontal" />

		<!-- Bottom Section -->
		<Pane defaultSize={75} minSize={50} maxSize={100} class="h-full">
			<PaneGroup direction="horizontal" class="h-full" autoSaveId="BottomPaneGroup">
				<!-- Core Words -->
				<Pane defaultSize={50} minSize={25} maxSize={75} class="h-full" style="min-width: 0">
					<div class="h-full flex items-center justify-center bg-green-50 p-4 rounded-lg shadow-sm">
						<div class="text-2xl text-gray-700 font-medium">Core Words</div>
					</div>
				</Pane>
				
				<Resizer orientation="vertical" />
				
				<!-- Predictive Words -->
				<Pane defaultSize={50} minSize={25} maxSize={75} class="h-full" style="min-width: 200px">
					<div class="h-full flex items-center justify-center bg-amber-50 p-4 rounded-lg shadow-sm">
						<div class="text-2xl text-gray-700 font-medium">Predictive Words</div>
					</div>
				</Pane>
			</PaneGroup>
		</Pane>
	</PaneGroup>
</main>

<style>
</style>
