<script lang="ts">
  import { navTo, formatCurrency, formatDate, statusColor } from "$lib/utils";
  import "@ui5/webcomponents/dist/Card.js";
  import "@ui5/webcomponents/dist/CardHeader.js";
  import "@ui5/webcomponents/dist/Icon.js";
  import "@ui5/webcomponents/dist/Tag.js";
  import "@ui5/webcomponents/dist/List.js";
  import "@ui5/webcomponents/dist/ListItemStandard.js";
  import "@ui5/webcomponents/dist/Title.js";
  import "@ui5/webcomponents-icons/dist/AllIcons.js";
  import BarChart from "$lib/charts/BarChart.svelte";
  import ColumnChart from "$lib/charts/ColumnChart.svelte";

  import type { PageData } from "./$types";

  let { data }: { data: PageData } = $props();

  const statusData = $derived([
    { label: "Pending", count: data.pendingCount, color: "var(--sapCriticalColor)" },
    { label: "Approved", count: data.approvedCount, color: "var(--sapPositiveColor)" },
    { label: "Rejected", count: data.rejectedCount, color: "var(--sapNegativeColor)" },
    { label: "Draft", count: data.draftCount, color: "var(--sapNeutralColor)" },
  ]);
</script>

<div class="dashboard">
  <!-- KPI Cards -->
  <div class="kpi-grid">
    <ui5-card class="kpi-card kpi-information">
      <ui5-card-header
        slot="header"
        title-text="Total Orders"
        subtitle-text={String(data.totalCount)}
        interactive
        role="button"
        tabindex="0"
        onclick={() => navTo("/po-tracker/orders")}
        onkeydown={(e: KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && navTo("/po-tracker/orders")}
      >
        <ui5-icon name="cart" slot="avatar" class="icon-information"></ui5-icon>
      </ui5-card-header>
    </ui5-card>

    <ui5-card class="kpi-card kpi-critical">
      <ui5-card-header
        slot="header"
        title-text="Pending Approval"
        subtitle-text={String(data.pendingCount)}
        status={data.pendingCount > 0 ? `${data.pendingCount} awaiting` : "None"}
        interactive
        role="button"
        tabindex="0"
        onclick={() => navTo("/po-tracker/orders?status=Pending")}
        onkeydown={(e: KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && navTo("/po-tracker/orders?status=Pending")}
      >
        <ui5-icon name="pending" slot="avatar" class="icon-critical"></ui5-icon>
      </ui5-card-header>
    </ui5-card>

    <ui5-card class="kpi-card kpi-neutral">
      <ui5-card-header
        slot="header"
        title-text="Draft"
        subtitle-text={String(data.draftCount)}
        interactive
        role="button"
        tabindex="0"
        onclick={() => navTo("/po-tracker/orders?status=Draft")}
        onkeydown={(e: KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && navTo("/po-tracker/orders?status=Draft")}
      >
        <ui5-icon name="edit" slot="avatar" class="icon-neutral"></ui5-icon>
      </ui5-card-header>
    </ui5-card>

    <ui5-card class="kpi-card">
      <ui5-card-header
        slot="header"
        title-text="Total Spend"
        subtitle-text={formatCurrency(data.totalSpend)}
      >
        <ui5-icon name="money-bills" slot="avatar"></ui5-icon>
      </ui5-card-header>
    </ui5-card>
  </div>

  <!-- Charts Row -->
  <div class="charts-grid">
    <!-- Status Distribution Chart -->
    <ui5-card>
      <ui5-card-header slot="header" title-text="Orders by Status">
        <ui5-icon name="horizontal-bar-chart" slot="avatar"></ui5-icon>
      </ui5-card-header>
      <div class="chart-content">
        <BarChart data={statusData} ssr={false} />
      </div>
    </ui5-card>

    <!-- Monthly Volume Chart -->
    <ui5-card>
      <ui5-card-header slot="header" title-text="Monthly Order Volume">
        <ui5-icon name="vertical-bar-chart" slot="avatar"></ui5-icon>
      </ui5-card-header>
      <div class="chart-content">
        <ColumnChart data={data.monthlySpending} ssr={false} />
      </div>
    </ui5-card>
  </div>

  <!-- Recent Orders -->
  <ui5-card class="recent-orders-card">
    <ui5-card-header
      slot="header"
      title-text="Recent Purchase Orders"
      subtitle-text="Last 5 orders"
      interactive
      role="button"
      tabindex="0"
      onclick={() => navTo("/po-tracker/orders")}
      onkeydown={(e: KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && navTo("/po-tracker/orders")}
    >
      <ui5-icon name="list" slot="avatar"></ui5-icon>
    </ui5-card-header>

    <ui5-list>
      {#each data.recentOrders as order}
        <ui5-li
          description="{order.supplier} — {formatDate(order.createdAt)}"
          additional-text={order.status}
          additional-text-state={statusColor(order.status)}
          type="Navigation"
          role="button"
          tabindex="0"
          onclick={() => navTo(`/po-tracker/orders/${order.ID}`)}
          onkeydown={(e: KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && navTo(`/po-tracker/orders/${order.ID}`)}
        >
          {order.orderNumber} — {formatCurrency(Number(order.totalAmount))}
        </ui5-li>
      {/each}
    </ui5-list>
  </ui5-card>
</div>

<style>
  .dashboard {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 1rem;
    max-width: 1400px;
    margin: 0 auto;
    box-sizing: border-box;
  }

  .kpi-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 1rem;
  }

  /* KPI card color accents — top border via shadow part */
  :global(.kpi-information)::part(root) {
    border-top: 3px solid var(--sapInformativeColor);
  }

  :global(.kpi-critical)::part(root) {
    border-top: 3px solid var(--sapCriticalColor);
  }

  :global(.kpi-neutral)::part(root) {
    border-top: 3px solid var(--sapNeutralColor);
  }

  .icon-information {
    color: var(--sapInformativeColor);
  }

  .icon-critical {
    color: var(--sapCriticalColor);
  }

  .icon-neutral {
    color: var(--sapNeutralColor);
  }

  /* Charts */
  .charts-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 1rem;
  }

  .chart-content {
    padding: 1rem;
    width: 100%;
    min-width: 200px;
    box-sizing: border-box;
  }

  .recent-orders-card {
    margin-top: 0.5rem;
  }
</style>
