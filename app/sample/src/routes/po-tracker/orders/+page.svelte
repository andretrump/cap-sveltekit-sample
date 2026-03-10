<script lang="ts">
  import { navTo, formatCurrency, formatDate, statusColor } from "$lib/utils";
  import "@ui5/webcomponents/dist/Title.js";
  import "@ui5/webcomponents/dist/Table.js";
  import "@ui5/webcomponents/dist/TableHeaderRow.js";
  import "@ui5/webcomponents/dist/TableHeaderCell.js";
  import "@ui5/webcomponents/dist/TableRow.js";
  import "@ui5/webcomponents/dist/TableCell.js";
  import "@ui5/webcomponents/dist/Tag.js";
  import "@ui5/webcomponents/dist/Label.js";
  import "@ui5/webcomponents/dist/TabContainer.js";
  import "@ui5/webcomponents/dist/Tab.js";
  import "@ui5/webcomponents-fiori/dist/Page.js";
  import "@ui5/webcomponents/dist/Bar.js";
  import "@ui5/webcomponents-icons/dist/AllIcons.js";

  import type { TabContainerTabSelectEventDetail } from "@ui5/webcomponents/dist/TabContainer.js";
  import type { PageData } from "./$types";

  let { data }: { data: PageData } = $props();

  let activeFilter = $derived(data.statusFilter || "All");

  function onTabSelect(event: CustomEvent<TabContainerTabSelectEventDetail>) {
    const status = event.detail.tab.getAttribute("data-status");
    if (!status) return;
    if (status === "All") {
      navTo("/po-tracker/orders");
    } else {
      navTo(`/po-tracker/orders?status=${status}`);
    }
  }
</script>

<ui5-page id="orders-page" background-design="Solid">
  <div slot="header" class="orders-header">
    <ui5-tabcontainer
      tab-layout="Inline"
      ontab-select={onTabSelect}
      collapsed>
      <ui5-tab data-status="All"
        text="All ({data.totalCount})"
        icon="list"
        selected={activeFilter === "All"}>
      </ui5-tab>
      <ui5-tab data-status="Pending"
        text="Pending ({data.pendingCount})"
        icon="pending"
        design="Critical"
        selected={activeFilter === "Pending"}>
      </ui5-tab>
      <ui5-tab data-status="Approved"
        text="Approved ({data.approvedCount})"
        icon="accept"
        design="Positive"
        selected={activeFilter === "Approved"}>
      </ui5-tab>
      <ui5-tab data-status="Rejected"
        text="Rejected ({data.rejectedCount})"
        icon="decline"
        design="Negative"
        selected={activeFilter === "Rejected"}>
      </ui5-tab>
      <ui5-tab data-status="Draft"
        text="Draft ({data.draftCount})"
        icon="edit"
        selected={activeFilter === "Draft"}>
      </ui5-tab>
    </ui5-tabcontainer>
  </div>

  <!-- Orders Table -->
  <ui5-bar design="Header" class="table-toolbar">
    <ui5-title slot="startContent" level="H4">Purchase Orders ({data.orders.length})</ui5-title>
  </ui5-bar>
  <ui5-table>
    <ui5-table-header-row slot="headerRow" sticky>
      <ui5-table-header-cell><span>Order Number</span></ui5-table-header-cell>
      <ui5-table-header-cell><span>Supplier</span></ui5-table-header-cell>
      <ui5-table-header-cell><span>Status</span></ui5-table-header-cell>
      <ui5-table-header-cell width="130px"><span class="align-right">Amount</span></ui5-table-header-cell>
      <ui5-table-header-cell><span>Created At</span></ui5-table-header-cell>
      <ui5-table-header-cell><span>Created By</span></ui5-table-header-cell>
    </ui5-table-header-row>

    {#each data.orders as order}
      <ui5-table-row
        interactive
        role="button"
        tabindex="0"
        onclick={() => navTo(`/po-tracker/orders/${order.ID}`)}
        onkeydown={(e: KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && navTo(`/po-tracker/orders/${order.ID}`)}
      >
        <ui5-table-cell><span><strong>{order.orderNumber}</strong></span></ui5-table-cell>
        <ui5-table-cell><span>{order.supplier}</span></ui5-table-cell>
        <ui5-table-cell>
          <ui5-tag design={statusColor(order.status)}>{order.status}</ui5-tag>
        </ui5-table-cell>
        <ui5-table-cell><span class="align-right">{formatCurrency(Number(order.totalAmount))}</span></ui5-table-cell>
        <ui5-table-cell><span>{formatDate(order.createdAt)}</span></ui5-table-cell>
        <ui5-table-cell><span>{order.createdBy}</span></ui5-table-cell>
      </ui5-table-row>
    {/each}
  </ui5-table>
</ui5-page>

<style>
  ui5-page#orders-page {
    height: 100%;
  }

  ui5-page#orders-page::part(header) {
    padding: 0;
  }

  ui5-page#orders-page::part(content) {
    padding: 0;
  }

  .orders-header {
    display: flex;
    flex-direction: column;
  }

  .table-toolbar {
    position: sticky;
    top: 0;
    z-index: 2;
  }

  ui5-table-row {
    cursor: pointer;
  }

  :global(ui5-tag) {
    min-width: 5.5rem;
  }

  .align-right {
    display: block;
    text-align: right;
    width: 100%;
  }
</style>
