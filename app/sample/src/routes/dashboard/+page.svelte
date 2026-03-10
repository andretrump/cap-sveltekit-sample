<script lang="ts">
  import { Avatar } from "@skeletonlabs/skeleton-svelte";
  import BarChart from "$lib/charts/BarChart.svelte";
  import ColumnChart from "$lib/charts/ColumnChart.svelte";
  import { formatCurrency, formatDate } from "$lib/utils";
  import type { PageData } from "./$types";

  let { data }: { data: PageData } = $props();

  const statusColors: Record<string, string> = {
    Pending: "bg-warning-500/20 text-warning-300",
    Approved: "bg-success-500/20 text-success-300",
    Rejected: "bg-error-500/20 text-error-300",
    Draft: "bg-surface-500/20 text-surface-300",
  };

  const statusData = $derived([
    { label: "Pending", count: data.pendingCount, color: "oklch(0.82 0.14 76.72)" },
    { label: "Approved", count: data.approvedCount, color: "oklch(0.83 0.13 174.96)" },
    { label: "Rejected", count: data.rejectedCount, color: "oklch(0.64 0.22 28.71)" },
    { label: "Draft", count: data.draftCount, color: "oklch(0.62 0 0)" },
  ]);
</script>

<div class="space-y-6">
  <!-- Page Title -->
  <div>
    <h2 class="text-2xl font-bold text-surface-900 dark:text-surface-50">Dashboard</h2>
    <p class="text-surface-500 dark:text-surface-400 text-sm mt-1">Purchase Order overview</p>
  </div>

  <!-- KPI Cards -->
  {#snippet kpiCard(icon: string, label: string, value: string, avatarBg: string, valueClass: string, border?: string)}
    <div class="card bg-surface-100 dark:bg-surface-800 p-5 rounded-xl shadow-sm {border ?? ''}">
      <div class="flex items-center gap-3 mb-2">
        <Avatar name={label} background={avatarBg} size="sm">
          {#snippet children()}{icon}{/snippet}
        </Avatar>
        <span class="text-sm font-medium text-surface-500 dark:text-surface-400">{label}</span>
      </div>
      <p class="text-3xl font-bold {valueClass}">{value}</p>
    </div>
  {/snippet}

  <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
    {@render kpiCard("🛒", "Total Orders", String(data.totalCount), "preset-filled-primary-500", "text-surface-900 dark:text-surface-50")}
    {@render kpiCard("⏳", "Pending Approval", String(data.pendingCount), "preset-filled-warning-500", "text-warning-600 dark:text-warning-400", "border-l-4 border-warning-500")}
    {@render kpiCard("📝", "Draft", String(data.draftCount), "preset-filled-surface-500", "text-surface-600 dark:text-surface-300", "border-l-4 border-surface-400")}
    {@render kpiCard("💰", "Approved Spend", formatCurrency(data.totalSpend), "preset-filled-success-500", "text-success-600 dark:text-success-400", "border-l-4 border-success-500")}
  </section>

  <!-- Charts Row -->
  {#snippet chartCard(title: string, content: import('svelte').Snippet)}
    <div class="card bg-surface-100 dark:bg-surface-800 p-5 rounded-xl shadow-sm text-surface-800 dark:text-surface-200">
      <h3 class="text-base font-semibold text-surface-900 dark:text-surface-50 mb-4">{title}</h3>
      {@render content()}
    </div>
  {/snippet}

  <section class="grid grid-cols-1 lg:grid-cols-2 gap-6">
    {#snippet statusChart()}<BarChart data={statusData} />{/snippet}
    {#snippet spendingChart()}<ColumnChart data={data.monthlySpending} />{/snippet}
    {@render chartCard("Orders by Status", statusChart)}
    {@render chartCard("Monthly Spending", spendingChart)}
  </section>

  <!-- Recent Orders Table -->
  <section class="card bg-surface-100 dark:bg-surface-800 p-5 rounded-xl shadow-sm">
    <h3 class="text-base font-semibold text-surface-900 dark:text-surface-50 mb-4">Recent Orders</h3>
    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead class="sticky top-0 z-10 bg-surface-100 dark:bg-surface-800">
          <tr class="border-b border-surface-300 dark:border-surface-600">
            <th class="text-left py-2 px-3 font-semibold text-surface-900 dark:text-surface-200">Order #</th>
            <th class="text-left py-2 px-3 font-semibold text-surface-900 dark:text-surface-200">Supplier</th>
            <th class="text-left py-2 px-3 font-semibold text-surface-900 dark:text-surface-200">Status</th>
            <th class="text-right py-2 px-3 font-semibold text-surface-900 dark:text-surface-200">Amount</th>
            <th class="text-left py-2 px-3 font-semibold text-surface-900 dark:text-surface-200">Created</th>
          </tr>
        </thead>
        <tbody>
          {#each data.recentOrders as order}
            <tr class="border-b border-surface-200 dark:border-surface-700 hover:bg-surface-200/50 dark:hover:bg-surface-700/50 transition-colors">
              <td class="py-2.5 px-3 font-medium text-surface-900 dark:text-surface-100">{order.orderNumber}</td>
              <td class="py-2.5 px-3 text-surface-800 dark:text-surface-200">{order.supplier}</td>
              <td class="py-2.5 px-3">
                <span class="badge {statusColors[order.status] || 'preset-secondary'} text-xs">
                  {order.status}
                </span>
              </td>
              <td class="py-2.5 px-3 text-right font-mono text-surface-900 dark:text-surface-100">{formatCurrency(Number(order.totalAmount))}</td>
              <td class="py-2.5 px-3 text-surface-800 dark:text-surface-300">{formatDate(order.createdAt)}</td>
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
