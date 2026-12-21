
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
