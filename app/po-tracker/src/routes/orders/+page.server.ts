import type { PageServerLoad } from "./$types";
import cds from "@sap/cds";
import PurchaseOrderService, { PurchaseOrders } from "#cds-models/PurchaseOrderService";

export const load: PageServerLoad = async ({ url }) => {
  const purchaseOrderService = await cds.connect.to(PurchaseOrderService);

  const statusFilter = url.searchParams.get("status");

  let query = SELECT.from(PurchaseOrders).orderBy("createdAt desc");
  if (statusFilter) {
    query = query.where({ status: statusFilter });
  }

  const [
    orders,
    totalCount,
    pendingCount,
    approvedCount,
    rejectedCount,
    draftCount,
  ] = await purchaseOrderService.run([
    query,
    SELECT.one.from(PurchaseOrders).columns("count(*) as value"),
    SELECT.one.from(PurchaseOrders).columns("count(*) as value").where({ status: "Pending" }),
    SELECT.one.from(PurchaseOrders).columns("count(*) as value").where({ status: "Approved" }),
    SELECT.one.from(PurchaseOrders).columns("count(*) as value").where({ status: "Rejected" }),
    SELECT.one.from(PurchaseOrders).columns("count(*) as value").where({ status: "Draft" }),
  ]);

  return {
    orders,
    statusFilter,
    totalCount: totalCount.value,
    pendingCount: pendingCount.value,
    approvedCount: approvedCount.value,
    rejectedCount: rejectedCount.value,
    draftCount: draftCount.value,
  };
};
