<script lang="ts">
  import type { PageData } from "./$types";

  let { data }: { data: PageData } = $props();

  function formatCurrency(amount: number): string {
    return new Intl.NumberFormat("en-US", {
      style: "decimal",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount) + " EUR";
  }

  function formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  const statusColors: Record<string, string> = {
    Pending: "preset-warning",
    Approved: "preset-success",
    Rejected: "preset-error",
    Draft: "preset-secondary",
  };

  // Compute bar heights as percentages
  const maxSpending = $derived(Math.max(...data.monthlySpending.map((m) => m.amount), 1));

  const statusData = $derived([
    { label: "Pending", count: data.pendingCount, color: "bg-warning-500" },
    { label: "Approved", count: data.approvedCount, color: "bg-success-500" },
    { label: "Rejected", count: data.rejectedCount, color: "bg-error-500" },
    { label: "Draft", count: data.draftCount, color: "bg-surface-400" },
  ]);

  const maxStatusCount = $derived(Math.max(...statusData.map((s) => s.count), 1));
</script>

<div class="space-y-6">
  <!-- Page Title -->
  <div>
    <h2 class="text-2xl font-bold text-surface-900 dark:text-surface-50">Dashboard</h2>
    <p class="text-surface-500 dark:text-surface-400 text-sm mt-1">Purchase Order overview</p>
  </div>

  <!-- KPI Cards -->
  <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    <!-- Total Orders -->
    <div class="card bg-surface-100 dark:bg-surface-800 p-5 rounded-xl shadow-sm">
      <div class="flex items-center gap-3 mb-2">
        <span class="text-2xl">🛒</span>
        <span class="text-sm font-medium text-surface-500 dark:text-surface-400">Total Orders</span>
      </div>
      <p class="text-3xl font-bold text-surface-900 dark:text-surface-50">{data.totalCount}</p>
    </div>

    <!-- Pending -->
    <div class="card bg-surface-100 dark:bg-surface-800 p-5 rounded-xl shadow-sm border-l-4 border-warning-500">
      <div class="flex items-center gap-3 mb-2">
        <span class="text-2xl">⏳</span>
        <span class="text-sm font-medium text-surface-500 dark:text-surface-400">Pending Approval</span>
      </div>
      <p class="text-3xl font-bold text-warning-600 dark:text-warning-400">{data.pendingCount}</p>
      {#if data.pendingCount > 0}
        <p class="text-xs text-surface-500 mt-1">{data.pendingCount} awaiting review</p>
      {/if}
    </div>

    <!-- Draft -->
    <div class="card bg-surface-100 dark:bg-surface-800 p-5 rounded-xl shadow-sm border-l-4 border-surface-400">
      <div class="flex items-center gap-3 mb-2">
        <span class="text-2xl">📝</span>
        <span class="text-sm font-medium text-surface-500 dark:text-surface-400">Draft</span>
      </div>
      <p class="text-3xl font-bold text-surface-600 dark:text-surface-300">{data.draftCount}</p>
    </div>

    <!-- Total Spend -->
    <div class="card bg-surface-100 dark:bg-surface-800 p-5 rounded-xl shadow-sm border-l-4 border-success-500">
      <div class="flex items-center gap-3 mb-2">
        <span class="text-2xl">💰</span>
        <span class="text-sm font-medium text-surface-500 dark:text-surface-400">Approved Spend</span>
      </div>
      <p class="text-2xl font-bold text-success-600 dark:text-success-400">{formatCurrency(data.totalSpend)}</p>
    </div>
  </section>

  <!-- Charts Row -->
  <section class="grid grid-cols-1 lg:grid-cols-2 gap-6">
    <!-- Status Distribution -->
    <div class="card bg-surface-100 dark:bg-surface-800 p-5 rounded-xl shadow-sm">
      <h3 class="text-base font-semibold text-surface-900 dark:text-surface-50 mb-4">Orders by Status</h3>
      <div class="space-y-3">
        {#each statusData as status}
          <div class="flex items-center gap-3">
            <span class="w-20 text-sm text-surface-600 dark:text-surface-400 shrink-0">{status.label}</span>
            <div class="flex-1 bg-surface-200 dark:bg-surface-700 rounded-full h-6 overflow-hidden">
              <div
                class="{status.color} h-full rounded-full transition-all flex items-center justify-end pr-2"
                style="width: {Math.max((status.count / maxStatusCount) * 100, status.count > 0 ? 8 : 0)}%"
              >
                {#if status.count > 0}
                  <span class="text-xs font-bold text-white">{status.count}</span>
                {/if}
              </div>
            </div>
          </div>
        {/each}
      </div>
    </div>

    <!-- Monthly Spending Chart -->
    <div class="card bg-surface-100 dark:bg-surface-800 p-5 rounded-xl shadow-sm">
      <h3 class="text-base font-semibold text-surface-900 dark:text-surface-50 mb-4">Monthly Spending</h3>
      <div class="flex items-end gap-2 h-48">
        {#each data.monthlySpending as month}
          <div class="flex-1 flex flex-col items-center justify-end h-full">
            <div
              class="w-full bg-primary-500 rounded-t transition-all"
              style="height: {Math.max((month.amount / maxSpending) * 100, month.amount > 0 ? 4 : 1)}%"
              title="{month.month}: {formatCurrency(month.amount)}"
            ></div>
            <span class="text-[10px] text-surface-500 dark:text-surface-400 mt-1.5 whitespace-nowrap">{month.month}</span>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- Recent Orders Table -->
  <section class="card bg-surface-100 dark:bg-surface-800 p-5 rounded-xl shadow-sm">
    <h3 class="text-base font-semibold text-surface-900 dark:text-surface-50 mb-4">Recent Orders</h3>
    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-surface-300 dark:border-surface-600">
            <th class="text-left py-2 px-3 font-semibold text-surface-600 dark:text-surface-400">Order #</th>
            <th class="text-left py-2 px-3 font-semibold text-surface-600 dark:text-surface-400">Supplier</th>
            <th class="text-left py-2 px-3 font-semibold text-surface-600 dark:text-surface-400">Status</th>
            <th class="text-right py-2 px-3 font-semibold text-surface-600 dark:text-surface-400">Amount</th>
            <th class="text-left py-2 px-3 font-semibold text-surface-600 dark:text-surface-400">Created</th>
          </tr>
        </thead>
        <tbody>
          {#each data.recentOrders as order}
            <tr class="border-b border-surface-200 dark:border-surface-700 hover:bg-surface-200/50 dark:hover:bg-surface-700/50 transition-colors">
              <td class="py-2.5 px-3 font-medium text-surface-900 dark:text-surface-100">{order.orderNumber}</td>
              <td class="py-2.5 px-3 text-surface-700 dark:text-surface-300">{order.supplier}</td>
              <td class="py-2.5 px-3">
                <span class="badge {statusColors[order.status] || 'preset-secondary'} text-xs">
                  {order.status}
                </span>
              </td>
              <td class="py-2.5 px-3 text-right font-mono text-surface-800 dark:text-surface-200">{formatCurrency(Number(order.totalAmount))}</td>
              <td class="py-2.5 px-3 text-surface-500 dark:text-surface-400">{formatDate(order.createdAt)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </section>

  <p class="text-center text-xs text-surface-400 dark:text-surface-500 mt-4">
    This page is fully server-side rendered. View source to see pre-rendered HTML.
  </p>
</div>
