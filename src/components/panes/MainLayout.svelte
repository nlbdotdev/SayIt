<script lang="ts">
    import { PaneGroup, Pane, PaneResizer } from "paneforge";
    import Resizer from '../components/Resizer.svelte';
    import MessageBox from '../content/MessageBox.svelte';
    import PredictivePhrases from '../content/PredictivePhrases.svelte';
    import CoreWords from '../content/CoreWords.svelte';
    import PredictiveWords from '../content/PredictiveWords.svelte';
</script>

<PaneGroup direction="vertical" style="height: calc(100%)" class="rounded-xl shadow-lg bg-gray-50" autoSaveId="MainPaneGroup">
    <!-- Message Display Box -->
    <Pane defaultSize={12.5} minSize={10} maxSize={15} class="rounded-lg">
        <MessageBox />
    </Pane>
    <Resizer orientation="horizontal" />
    
    <!-- Predictive Phrases -->
    <Pane defaultSize={12.5} minSize={10} maxSize={15} class="h-full">
        <PredictivePhrases />
    </Pane>
    
    <Resizer orientation="horizontal" />

    <!-- Bottom Section -->
    <Pane defaultSize={75} minSize={50} maxSize={100} class="h-full">
        <PaneGroup direction="horizontal" class="h-full" autoSaveId="BottomPaneGroup">
            <!-- Core Words -->
            <Pane defaultSize={50} minSize={25} maxSize={75} class="h-full" style="min-width: 0">
                <CoreWords />
            </Pane>
            
            <Resizer orientation="vertical" />
            
            <!-- Predictive Words -->
            <Pane defaultSize={50} minSize={25} maxSize={75} class="h-full" style="min-width: 200px">
                <PredictiveWords />
            </Pane>
        </PaneGroup>
    </Pane>
</PaneGroup> 