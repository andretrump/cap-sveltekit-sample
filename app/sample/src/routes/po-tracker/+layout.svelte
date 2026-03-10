<script lang="ts">
  import { navTo } from "$lib/utils";
  import "@ui5/webcomponents-fiori/dist/ShellBar.js";
  import "@ui5/webcomponents/dist/Avatar.js";
  import "@ui5/webcomponents/dist/Button.js";
  import "@ui5/webcomponents-icons/dist/AllIcons.js";

  let { children }: { children: any } = $props();

  function navigateBack() {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      navTo("/");
    }
  }
</script>

<svelte:head>
  <title>PO Tracker</title>
</svelte:head>

<div class="app">
  <header>
    <ui5-shellbar
      primary-title="Purchase Order Tracker"
      onlogo-click={() => navTo("/po-tracker")}
    >
      <ui5-icon slot="logo" name="shipping-status"></ui5-icon>
      <ui5-button
        slot="startButton"
        icon="nav-back"
        role="button"
        tabindex="0"
        onclick={navigateBack}
        onkeydown={(e: KeyboardEvent) => (e.key === "Enter" || e.key === " ") && navigateBack()}
      ></ui5-button>

      <ui5-avatar slot="profile" initials="SU" size="XS" color-scheme="Accent6">
      </ui5-avatar>
    </ui5-shellbar>
  </header>

  <main>
    {@render children()}
  </main>
</div>

<style>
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
