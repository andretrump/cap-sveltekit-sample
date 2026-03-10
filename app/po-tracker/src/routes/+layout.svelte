<script lang="ts">
  import { navTo } from "$lib/utils";
  import "@ui5/webcomponents-fiori/dist/ShellBar.js";
  import "@ui5/webcomponents/dist/Avatar.js";
  import "@ui5/webcomponents/dist/Button.js";
  import "@ui5/webcomponents-icons/dist/AllIcons.js";

  import type { LayoutData } from "./$types";

  let { children, data }: { children: any; data: LayoutData } = $props();

  function navigateBack() {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      navTo("/");
    }
  }
</script>

<svelte:head>
  <title>Purchase Order Tracker</title>
</svelte:head>

<div class="app">
  <header>
    <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
    <ui5-shellbar primary-title="Purchase Order Tracker" interactive-logo onlogo-click={() => navTo("/")}>
      <ui5-button
        slot="startButton"
        icon="nav-back"
        role="button"
        tabindex="0"
        onclick={navigateBack}
        onkeydown={(e: KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && navigateBack()}
      ></ui5-button>

      <ui5-avatar
        slot="profile"
        initials={data.user.slice(0, 2).toUpperCase()}
        size="XS"
        color-scheme="Accent6"
      ></ui5-avatar>
    </ui5-shellbar>
  </header>

  <main>
    {@render children()}
  </main>
</div>

<style>
  :global(body) {
    margin: 0;
    font-family: var(--sapFontFamily, "72", "72full", Arial, Helvetica, sans-serif);
    background: var(--sapBackgroundColor, #f5f6f7);
    color: var(--sapTextColor, #32363a);
  }

  .app {
    height: 100vh;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  main {
    flex: 1;
    width: 100%;
    overflow: auto;
    background-color: var(--sapBackgroundColor);
  }
</style>
