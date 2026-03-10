import cds from "@sap/cds";

export default class PurchaseOrderService extends cds.ApplicationService {
  async init() {
    const { PurchaseOrders, StatusChanges } = this.entities;

    this.on("approveOrder", PurchaseOrders, async (req) => {
      const ID = req.params[0].ID;
      const { comment } = req.data;

      const order = await SELECT.one.from(PurchaseOrders).where({ ID });
      if (!order) return req.error(404, "Order not found");
      if (order.status !== "Pending") return req.error(400, "Only pending orders can be approved");

      await UPDATE(PurchaseOrders).set({ status: "Approved" }).where({ ID });
      await INSERT.into(StatusChanges).entries({
        parent_ID: ID,
        status: "Approved",
        changedBy: req.user.id,
        changedAt: new Date().toISOString(),
        comment: comment || "Approved",
      });
    });

    this.on("rejectOrder", PurchaseOrders, async (req) => {
      const ID = req.params[0].ID;
      const { comment } = req.data;

      const order = await SELECT.one.from(PurchaseOrders).where({ ID });
      if (!order) return req.error(404, "Order not found");
      if (order.status !== "Pending") return req.error(400, "Only pending orders can be rejected");

      await UPDATE(PurchaseOrders).set({ status: "Rejected" }).where({ ID });
      await INSERT.into(StatusChanges).entries({
        parent_ID: ID,
        status: "Rejected",
        changedBy: req.user.id,
        changedAt: new Date().toISOString(),
        comment: comment || "Rejected",
      });
    });

    return super.init();
  }
}
