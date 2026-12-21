
export interface CheckoutLine {
  menuItemId: string;
  quantity: number;
  expectedUnitPrice: number;
}

export interface CheckoutCart {
  items: CheckoutLine[];
  expectedTotal: number;
}

export interface CheckoutRequest extends CheckoutCart {
  requestId: string;
}

export interface OrderLine {
  menuItemId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface Quote {
  lines: OrderLine[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  priceChanged: boolean;
}

export interface Order extends Omit<Quote, 'priceChanged'> {
  id: string;
  status: string;
  createdAt: string;
}

export type DeliveryStatus =
  | 'CONFIRMED'
  | 'PREPARING'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'CANCELLED';

export interface StatusEvent {
  status: DeliveryStatus;
  occurredAt: string;
}

export interface TrackedOrder extends Order {
  status: DeliveryStatus;
  statusEvents: StatusEvent[];
}
