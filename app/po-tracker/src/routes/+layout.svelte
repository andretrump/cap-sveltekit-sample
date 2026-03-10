<script lang="ts">
  let { children }: { children: any } = $props();
</script>

<svelte:head>
  <title>Purchase Order Tracker</title>
</svelte:head>

{@render children()}

<style>
  :global(body) {
    margin: 0;
    font-family: var(--sapFontFamily, "72", "72full", Arial, Helvetica, sans-serif);
    background: var(--sapBackgroundColor, #f5f6f7);
    color: var(--sapTextColor, #32363a);
  }
</style>
