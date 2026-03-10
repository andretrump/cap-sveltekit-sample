import type { PageServerLoad } from "./$types";
import cds from "@sap/cds";
import PurchaseOrderService, { PurchaseOrders } from "#cds-models/PurchaseOrderService";

export const load: PageServerLoad = async () => {
  const purchaseOrderService = await cds.connect.to(PurchaseOrderService);

  // Build month boundaries for the last 6 months
  const now = new Date();
  const months: { label: string; from: string; to: string }[] = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const next = new Date(d.getFullYear(), d.getMonth() + 1, 1);
    months.push({
      label: d.toLocaleDateString("en-US", { month: "short", year: "2-digit" }),
      from: d.toISOString(),
      to: next.toISOString(),
    });
  }

  const [
    totalCount,
    pendingCount,
    approvedCount,
    rejectedCount,
    draftCount,
    totalSpend,
    recentOrders,
    ...monthlyResults
  ] = await purchaseOrderService.run([
    SELECT.one.from(PurchaseOrders).columns("count(*) as value"),
    SELECT.one.from(PurchaseOrders).columns("count(*) as value").where({ status: "Pending" }),
    SELECT.one.from(PurchaseOrders).columns("count(*) as value").where({ status: "Approved" }),
    SELECT.one.from(PurchaseOrders).columns("count(*) as value").where({ status: "Rejected" }),
    SELECT.one.from(PurchaseOrders).columns("count(*) as value").where({ status: "Draft" }),
    SELECT.one.from(PurchaseOrders).columns("sum(totalAmount) as value").where({ status: "Approved" }),
    SELECT.from(PurchaseOrders).orderBy("createdAt desc").limit(5),
    ...months.map((m) =>
      SELECT.one
        .from(PurchaseOrders)
        .columns("sum(totalAmount) as value")
        .where("createdAt >=", m.from, "and createdAt <", m.to)
    ),
  ]);

  const monthlySpending = months.map((m, i) => ({
    month: m.label,
    amount: Number(monthlyResults[i]?.value) || 0,
  }));

  return {
    totalCount: totalCount.value,
    pendingCount: pendingCount.value,
    approvedCount: approvedCount.value,
    rejectedCount: rejectedCount.value,
    draftCount: draftCount.value,
    totalSpend: totalSpend.value,
    recentOrders,
    monthlySpending,
  };
};
