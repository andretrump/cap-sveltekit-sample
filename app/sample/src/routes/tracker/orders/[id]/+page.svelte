<script lang="ts">
  import {
    formatCurrency,
    formatDate,
    formatDateTime,
    statusColor,
    statusIcon,
  } from "$lib/utils";
  import { enhance } from "$app/forms";
  import "@ui5/webcomponents/dist/Title.js";
  import "@ui5/webcomponents/dist/Label.js";
  import "@ui5/webcomponents/dist/Tag.js";
  import "@ui5/webcomponents/dist/Icon.js";
  import "@ui5/webcomponents/dist/Card.js";
  import "@ui5/webcomponents/dist/CardHeader.js";
  import "@ui5/webcomponents/dist/Table.js";
  import "@ui5/webcomponents/dist/TableHeaderRow.js";
  import "@ui5/webcomponents/dist/TableHeaderCell.js";
  import "@ui5/webcomponents/dist/TableRow.js";
  import "@ui5/webcomponents/dist/TableCell.js";
  import "@ui5/webcomponents/dist/Button.js";
  import "@ui5/webcomponents/dist/Dialog.js";
  import "@ui5/webcomponents/dist/TextArea.js";
  import "@ui5/webcomponents/dist/Toolbar.js";
  import "@ui5/webcomponents/dist/ToolbarButton.js";
  import "@ui5/webcomponents-fiori/dist/DynamicPage.js";
  import "@ui5/webcomponents-fiori/dist/DynamicPageTitle.js";
  import "@ui5/webcomponents-fiori/dist/DynamicPageHeader.js";
  import "@ui5/webcomponents-fiori/dist/Timeline.js";
  import "@ui5/webcomponents-fiori/dist/TimelineItem.js";
  import "@ui5/webcomponents/dist/Bar.js";
  import "@ui5/webcomponents-icons/dist/AllIcons.js";

  import type Dialog from "@ui5/webcomponents/dist/Dialog.js";
  import type { PageData } from "./$types";

  let { data }: { data: PageData } = $props();

  let approveDialog = $state<Dialog>() as Dialog;
  let rejectDialog = $state<Dialog>() as Dialog;
  let approveForm = $state<HTMLFormElement>() as HTMLFormElement;
  let rejectForm = $state<HTMLFormElement>() as HTMLFormElement;

  const isPending = $derived(data.order?.status === "Pending");
</script>

{#if data.order}
  <ui5-dynamic-page id="order-detail-page">
    <ui5-dynamic-page-title slot="titleArea">
      <ui5-title slot="heading" level="H3">{data.order.orderNumber}</ui5-title>
      <ui5-title slot="snappedHeading" level="H3">{data.order.orderNumber}</ui5-title>

      <ui5-tag slot="snappedSubheading" design={statusColor(data.order.status)}>
        <ui5-icon name={statusIcon(data.order.status)} slot="icon"></ui5-icon>
        {data.order.status}
      </ui5-tag>

      <ui5-tag slot="subheading" design={statusColor(data.order.status)}>
        <ui5-icon name={statusIcon(data.order.status)} slot="icon"></ui5-icon>
        {data.order.status}
      </ui5-tag>

      {#if isPending}
        <ui5-toolbar slot="actionsBar" design="Transparent">
          <ui5-toolbar-button text="Approve" design="Positive" role="button" tabindex="0" onclick={() => approveDialog.open = true} onkeydown={(e: KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && (approveDialog.open = true)}></ui5-toolbar-button>
          <ui5-toolbar-button text="Reject" design="Negative" role="button" tabindex="0" onclick={() => rejectDialog.open = true} onkeydown={(e: KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && (rejectDialog.open = true)}></ui5-toolbar-button>
        </ui5-toolbar>
      {/if}
    </ui5-dynamic-page-title>

    <ui5-dynamic-page-header slot="headerArea">
      <div class="header-attributes">
        <div class="attribute">
          <ui5-label>Supplier</ui5-label>
          <span class="attribute-value">{data.order.supplier}</span>
        </div>
        <div class="attribute">
          <ui5-label>Total Amount</ui5-label>
          <span class="attribute-value">{formatCurrency(Number(data.order.totalAmount))}</span>
        </div>
        <div class="attribute">
          <ui5-label>Created By</ui5-label>
          <span class="attribute-value">{data.order.createdBy}</span>
        </div>
        <div class="attribute">
          <ui5-label>Created At</ui5-label>
          <span class="attribute-value">{formatDate(data.order.createdAt)}</span>
        </div>
      </div>
    </ui5-dynamic-page-header>

    <!-- Content -->
    <div class="detail-content">
      <!-- Line Items -->
      <ui5-card>
        <ui5-card-header
          slot="header"
          title-text="Line Items"
          subtitle-text="{data.items.length} item{data.items.length !== 1 ? 's' : ''}"
        >
          <ui5-icon name="money-bills" slot="avatar"></ui5-icon>
        </ui5-card-header>
        <ui5-table>
          <ui5-table-header-row slot="headerRow">
            <ui5-table-header-cell><span>Material</span></ui5-table-header-cell>
            <ui5-table-header-cell><span>Description</span></ui5-table-header-cell>
            <ui5-table-header-cell><span>Quantity</span></ui5-table-header-cell>
            <ui5-table-header-cell><span>Unit Price</span></ui5-table-header-cell>
            <ui5-table-header-cell><span>Total</span></ui5-table-header-cell>
          </ui5-table-header-row>

          {#each data.items as item}
            <ui5-table-row>
              <ui5-table-cell><span><strong>{item.material}</strong></span></ui5-table-cell>
              <ui5-table-cell><span>{item.description}</span></ui5-table-cell>
              <ui5-table-cell><span>{item.quantity}</span></ui5-table-cell>
              <ui5-table-cell><span>{formatCurrency(Number(item.unitPrice))}</span></ui5-table-cell>
              <ui5-table-cell><span>{formatCurrency(Number(item.totalPrice))}</span></ui5-table-cell>
            </ui5-table-row>
          {/each}
        </ui5-table>
      </ui5-card>

      <!-- Status History Timeline -->
      <ui5-card>
        <ui5-card-header
          slot="header"
          title-text="Status History"
        >
          <ui5-icon name="history" slot="avatar"></ui5-icon>
        </ui5-card-header>
        <div class="timeline-container">
          <ui5-timeline>
            {#each data.history as entry}
              <ui5-timeline-item
                title-text={entry.status}
                subtitle-text="{entry.changedBy} — {formatDateTime(entry.changedAt)}"
                icon={statusIcon(entry.status)}
              >
                {entry.comment || ""}
              </ui5-timeline-item>
            {/each}
          </ui5-timeline>
        </div>
      </ui5-card>
    </div>

  </ui5-dynamic-page>

  <!-- Approve Dialog -->
  <ui5-dialog bind:this={approveDialog} header-text="Approve Order">
    <form bind:this={approveForm} method="POST" action="?/approve" use:enhance={() => {
      return async ({ update }: { update: () => Promise<void> }) => {
        approveDialog.open = false;
        await update();
      };
    }}>
      <div class="dialog-content">
        <ui5-label for="approve-comment">Comment (optional)</ui5-label>
        <ui5-textarea
          id="approve-comment"
          name="comment"
          placeholder="Add an approval comment..."
          growing
        ></ui5-textarea>
      </div>
    </form>
    <div slot="footer" class="dialog-footer">
      <ui5-button design="Positive" role="button" tabindex="0" onclick={() => approveForm.requestSubmit()} onkeydown={(e: KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && approveForm.requestSubmit()}>
        Approve
      </ui5-button>
      <ui5-button design="Transparent" role="button" tabindex="0" onclick={() => approveDialog.open = false} onkeydown={(e: KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && (approveDialog.open = false)}>
        Cancel
      </ui5-button>
    </div>
  </ui5-dialog>

  <!-- Reject Dialog -->
  <ui5-dialog bind:this={rejectDialog} header-text="Reject Order">
    <form bind:this={rejectForm} method="POST" action="?/reject" use:enhance={() => {
      return async ({ update }: { update: () => Promise<void> }) => {
        rejectDialog.open = false;
        await update();
      };
    }}>
      <div class="dialog-content">
        <ui5-label for="reject-comment">Reason for rejection</ui5-label>
        <ui5-textarea
          id="reject-comment"
          name="comment"
          placeholder="Explain why this order is being rejected..."
          growing
          required
        ></ui5-textarea>
      </div>
    </form>
    <div slot="footer" class="dialog-footer">
      <ui5-button design="Negative" role="button" tabindex="0" onclick={() => rejectForm.requestSubmit()} onkeydown={(e: KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && rejectForm.requestSubmit()}>
        Reject
      </ui5-button>
      <ui5-button design="Transparent" role="button" tabindex="0" onclick={() => rejectDialog.open = false} onkeydown={(e: KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && (rejectDialog.open = false)}>
        Cancel
      </ui5-button>
    </div>
  </ui5-dialog>
{:else}
  <ui5-title level="H3">Order not found</ui5-title>
{/if}

<style>
  ui5-dynamic-page#order-detail-page {
    height: 100%;
  }

  /* Fix padding inside the dynamic page content area */
  :global(ui5-dynamic-page#order-detail-page::part(content)) {
    padding: 0;
  }

  .header-attributes {
    display: flex;
    flex-wrap: wrap;
    gap: 2rem;
    padding: 0.5rem 0;
  }

  .attribute {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .attribute-value {
    font-size: 1rem;
    font-weight: 600;
  }

  .detail-content {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 1rem;
  }

  .timeline-container {
    padding: 1rem;
  }

  .dialog-content {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    padding: 1rem;
    min-width: 400px;
  }

  .dialog-footer {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    width: 100%;
    box-sizing: border-box;
  }
</style>
