<script lang="ts">
  import "./dashboard.css";

  let { children }: { children: any } = $props();
</script>

<svelte:head>
  <title>PO Dashboard (SSR)</title>
</svelte:head>

<div class="bg-surface-50 dark:bg-surface-900 min-h-screen" data-theme="cerberus">
  <nav class="bg-surface-100 dark:bg-surface-800 border-b border-surface-200 dark:border-surface-700">
    <div class="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <a href="/app/po-tracker/" class="text-sm text-surface-500 dark:text-surface-400 hover:text-surface-700 dark:hover:text-surface-200 transition-colors">&larr; Home</a>
        <span class="text-surface-300 dark:text-surface-600">|</span>
        <span class="text-base font-semibold text-surface-900 dark:text-surface-50">Analytics Dashboard</span>
      </div>
    </div>
  </nav>
  <div class="max-w-7xl mx-auto p-6">
    {@render children()}
  </div>
</div>
