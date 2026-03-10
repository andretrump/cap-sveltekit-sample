<script lang="ts">
  import { navTo } from "$lib/utils";
  import "@ui5/webcomponents/dist/Card.js";
  import "@ui5/webcomponents/dist/CardHeader.js";
  import "@ui5/webcomponents/dist/Icon.js";
  import "@ui5/webcomponents/dist/Title.js";
  import "@ui5/webcomponents-icons/dist/AllIcons.js";
</script>

<div class="start-page">
  <div class="hero">
    <ui5-title level="H2">SAP CAP + SvelteKit Sample Apps</ui5-title>
    <p class="subtitle">Choose an app to get started</p>
  </div>

  <div class="card-grid">
    <!-- UI5 Web Components App -->
    <ui5-card
      class="nav-card"
      interactive
      role="button"
      tabindex="0"
      onclick={() => navTo("/po-tracker")}
      onkeydown={(e: KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && navTo("/po-tracker")}
    >
      <ui5-card-header
        slot="header"
        title-text="Purchase Order Tracker"
        subtitle-text="SAP UI5 Web Components"
      >
        <ui5-icon name="business-objects-experience" slot="avatar"></ui5-icon>
      </ui5-card-header>
      <div class="card-body">
        <div class="card-description">
          <p>Purchase order management sample app built with <strong>UI5 Web Components</strong> and Shadow DOM.</p>
          <ul>
            <li>Dashboard with KPIs and charts</li>
            <li>Orders list with filtering</li>
            <li>Order detail with approve / reject</li>
          </ul>
        </div>
        <div class="card-tag">
          <ui5-icon name="navigation-right-arrow" class="arrow-icon"></ui5-icon>
        </div>
      </div>
    </ui5-card>

    <!-- SSR Dashboard -->
    <ui5-card
      class="nav-card"
      interactive
      role="button"
      tabindex="0"
      onclick={() => navTo("/ssr-dashboard")}
      onkeydown={(e: KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && navTo("/ssr-dashboard")}
    >
      <ui5-card-header
        slot="header"
        title-text="Analytics Dashboard"
        subtitle-text="Server-Side Rendered (Skeleton UI)"
      >
        <ui5-icon name="performance" slot="avatar"></ui5-icon>
      </ui5-card-header>
      <div class="card-body">
        <div class="card-description">
          <p>Lightweight analytics dashboard using <strong>Skeleton UI + Tailwind CSS</strong> — fully pre-rendered on the server.</p>
          <ul>
            <li>All HTML visible in page source</li>
            <li>Works without JavaScript</li>
            <li>Instant first paint</li>
          </ul>
        </div>
        <div class="card-tag">
          <ui5-icon name="navigation-right-arrow" class="arrow-icon"></ui5-icon>
        </div>
      </div>
    </ui5-card>
  </div>
</div>

<style>
  .start-page {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 2rem 1rem;
    max-width: 900px;
    margin: 0 auto;
  }

  .hero {
    text-align: center;
    margin-bottom: 2rem;
  }

  .subtitle {
    margin-top: 0.5rem;
    color: var(--sapContent_LabelColor, #6a6d70);
    font-size: 0.95rem;
  }

  .card-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 1.5rem;
    width: 100%;
  }

  .card-body {
    padding: 1rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 140px;
  }

  .card-description p {
    margin: 0 0 0.5rem;
    font-size: 0.875rem;
    color: var(--sapTextColor, #32363a);
  }

  .card-description ul {
    margin: 0;
    padding-left: 1.2rem;
    font-size: 0.8125rem;
    color: var(--sapContent_LabelColor, #6a6d70);
    line-height: 1.6;
  }

  .card-tag {
    display: flex;
    justify-content: flex-end;
    margin-top: 0.75rem;
  }

  .arrow-icon {
    color: var(--sapContent_IconColor, #346187);
  }

  :global(.nav-card) {
    cursor: pointer;
  }
</style>
