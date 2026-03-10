namespace com.at.potracker;

using {
  cuid,
  managed,
  Currency
} from '@sap/cds/common';

type Status : String enum {
  Draft;
  Pending;
  Approved;
  Rejected;
}

entity PurchaseOrders : cuid, managed {
  orderNumber : String(20)  @mandatory;
  supplier    : String(100) @mandatory;
  status      : Status default 'Draft';
  totalAmount : Decimal(15, 2);
  currency    : Currency;
  items       : Composition of many PurchaseOrderItems
                  on items.parent = $self;
  history     : Composition of many StatusChanges
                  on history.parent = $self;
}

entity PurchaseOrderItems : cuid {
  parent      : Association to PurchaseOrders;
  material    : String(40);
  description : String(200);
  quantity    : Integer;
  unitPrice   : Decimal(15, 2);
  totalPrice  : Decimal(15, 2);
}

entity StatusChanges : cuid {
  parent    : Association to PurchaseOrders;
  status    : Status;
  changedBy : String(100);
  changedAt : DateTime;
  comment   : String(500);
}
