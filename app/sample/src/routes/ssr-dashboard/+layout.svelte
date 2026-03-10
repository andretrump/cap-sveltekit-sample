<script lang="ts">
  import "./dashboard.css";
  import { AppBar } from "@skeletonlabs/skeleton-svelte";
  import { navTo } from "$lib/utils";

  let { children }: { children: any } = $props();
</script>

<svelte:head>
  <title>PO Dashboard (SSR)</title>
</svelte:head>

<div class="dashboard-app bg-surface-50 dark:bg-surface-900" data-theme="cerberus">
  <AppBar
    background="bg-surface-100 dark:bg-surface-800"
    border="border-b border-surface-200 dark:border-surface-700"
    padding="px-6 py-3"
    shadow="shadow-sm"
  >
    {#snippet lead()}
      <div class="flex items-center gap-4">
        <button onclick={() => navTo("/")} class="flex items-center gap-1 text-sm text-surface-500 dark:text-surface-400 hover:text-surface-700 dark:hover:text-surface-200 transition-colors cursor-pointer">&larr; Home</button>
        <span class="text-surface-300 dark:text-surface-600">|</span>
        <span class="text-base font-semibold text-surface-900 dark:text-surface-50">Analytics Dashboard</span>
      </div>
    {/snippet}
  </AppBar>
  <main class="dashboard-content">
    <div class="max-w-7xl mx-auto p-6">
      {@render children()}
    </div>
  </main>
</div>

<style>
  .dashboard-app {
    height: 100vh;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .dashboard-content {
    flex: 1;
    overflow: auto;
  }
</style>
