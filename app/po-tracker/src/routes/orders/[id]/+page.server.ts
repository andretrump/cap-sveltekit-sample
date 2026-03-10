import type { Actions, PageServerLoad } from "./$types";
import cds from "@sap/cds";
import PurchaseOrderService, { PurchaseOrders, PurchaseOrderItems, StatusChanges } from "#cds-models/PurchaseOrderService";
import { fail } from "@sveltejs/kit";

export const load: PageServerLoad = async ({ params }) => {
  const purchaseOrderService = await cds.connect.to(PurchaseOrderService);

  const order = await purchaseOrderService.run(
    SELECT.one.from(PurchaseOrders).where({ ID: params.id })
  );

  if (!order) {
    return { status: 404, error: "Order not found" };
  }

  const items = await purchaseOrderService.run(
    SELECT.from(PurchaseOrderItems).where({ parent_ID: params.id })
  );

  const history = await purchaseOrderService.run(
    SELECT.from(StatusChanges)
      .where({ parent_ID: params.id })
      .orderBy("changedAt asc")
  );

  return { order, items, history };
};

export const actions: Actions = {
  approve: async ({ params, request }) => {
    const formData = await request.formData();
    const comment = formData.get("comment")?.toString() || "";
    try {
      const purchaseOrderService = await cds.connect.to("PurchaseOrderService") as any;
      await purchaseOrderService.approveOrder("PurchaseOrders", params.id, comment);
      return { success: true };
    } catch (e: any) {
      return fail(400, { error: e.message });
    }
  },

  reject: async ({ params, request }) => {
    const formData = await request.formData();
    const comment = formData.get("comment")?.toString() || "";
    try {
      const purchaseOrderService = await cds.connect.to("PurchaseOrderService") as any;
      await purchaseOrderService.rejectOrder("PurchaseOrders", params.id, comment);
      return { success: true };
    } catch (e: any) {
      return fail(400, { error: e.message });
    }
  },
};
