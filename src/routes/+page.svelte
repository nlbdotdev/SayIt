<script lang="ts">
    import MainLayout from "../components/panes/MainLayout.svelte";
    import MobileLayout from "../components/panes/MobileLayout.svelte";
    import FloatingMenu from "../components/components/FloatingMenu.svelte";
</script>

<main class="h-screen w-full bg-gray-100">
    <div class="hidden md:block h-full">
        <MainLayout />
    </div>
    <div class="block md:hidden h-full">
        <MobileLayout />
    </div>
    <FloatingMenu />
</main>

<style>
</style>
