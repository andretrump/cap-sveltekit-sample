using {com.at.potracker as postracker} from '../db/schema';

@requires: 'authenticated-user'
service PurchaseOrderService {
  entity PurchaseOrders     as projection on postracker.PurchaseOrders
    actions {
      action approveOrder(comment: String);
      action rejectOrder(comment: String);
    };

  entity PurchaseOrderItems as projection on postracker.PurchaseOrderItems;
  entity StatusChanges      as projection on postracker.StatusChanges;
}
