<script lang="ts">
</script>

<main class="flex h-screen w-full flex-col gap-4 bg-gray-100 p-4">
	<!-- Message Display Box -->
	<div class="h-1/8 rounded-lg bg-blue-100 p-4 shadow" role="region" aria-label="Message Display">
		<div class="text-2xl text-center">Message Box</div>
	</div>

	<!-- Predictive Phrases -->
	<div class="h-1/8 rounded-lg bg-purple-100 p-4 shadow" role="region" aria-label="Predictive Phrases">
		<div class="text-2xl text-center">Predictive Phrases</div>
	</div>

	<!-- Bottom Section - Core Words and Predictive Words side by side -->
	<div class="flex flex-1 gap-4 md:flex-row flex-col">
		<!-- Core Words -->
		<div class="flex-1 rounded-lg bg-yellow-100 p-4 shadow" role="region" aria-label="Core Words">
			<div class="text-2xl text-center">Core Words</div>
		</div>

		<!-- Predictive Words -->
		<div class="flex-1 rounded-lg bg-green-100 p-4 shadow" role="region" aria-label="Predictive Words">
			<div class="text-2xl text-center">Predictive Words</div>
		</div>
	</div>
</main>

<style>
	.app-container {
		font-family: Arial, sans-serif;
	}
</style>
