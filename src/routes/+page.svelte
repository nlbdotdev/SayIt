<script lang="ts">
	import { PaneGroup, Pane, PaneResizer } from "paneforge";
    import Resizer from '../components/Resizer.svelte';
</script>

<main class="h-screen w-full bg-gray-100 p-4">
	<PaneGroup direction="vertical" style="height: calc(100% - 2rem)" class="rounded-lg" autoSaveId="MainPaneGroup">
		<!-- Message Display Box -->
		<Pane defaultSize={12.5} class="rounded-lg bg-blue-500" style="min-height: 100px">
			<div class="flex h-full items-center justify-center p-4">
				<div class="text-2xl">Message Box</div>
			</div>
		</Pane>
		<Resizer orientation="horizontal" />
		
		<!-- Predictive Phrases -->
		<Pane defaultSize={12.5}>
			<div class="flex h-full items-center justify-center bg-purple-100 p-4 shadow">
				<div class="text-2xl">Predictive Phrases</div>
			</div>
		</Pane>
		
        <Resizer orientation="horizontal" />

		<!-- Bottom Section -->
		<Pane defaultSize={75} style="min-height: 200px">
			<PaneGroup direction="horizontal" style="height: 100%" class="rounded-lg" autoSaveId="BottomPaneGroup">
				<!-- Core Words -->
				<Pane defaultSize={50} class="rounded-lg bg-muted" style="min-width: 0">
					<div class="flex h-full items-center justify-center bg-yellow-100 p-4 shadow">
						<div class="text-2xl">Core Words</div>
					</div>
				</Pane>
				
				<Resizer orientation="vertical" />
				
				<!-- Predictive Words -->
				<Pane defaultSize={50} class="rounded-lg bg-muted" style="min-width: 0">
					<div class="flex h-full items-center justify-center bg-green-100 p-4 shadow">
						<div class="text-2xl">Predictive Words</div>
					</div>
				</Pane>
			</PaneGroup>
		</Pane>
	</PaneGroup>
</main>

<style>
</style>
