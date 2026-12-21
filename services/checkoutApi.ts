
import { api } from './api';

import type {
  CheckoutCart,
  CheckoutRequest,
  Quote,
  Order,
} from '../types/order';

const config = {
  headers: {
    Authorization: 'Bearer demo-token',
  },
};

export async function validateCheckout(cart: CheckoutCart) {
  const response = await api.post<Quote>(
    '/checkout/validate',
    cart,
    config
  );

  return response.data;
}

export async function createOrder(request: CheckoutRequest) {
  const response = await api.post<Order>(
    '/orders',
    request,
    config
  );

  const order = response.data;

  if (
    !order ||
    typeof order.id !== 'string' ||
    !Number.isSafeInteger(order.total) ||
    order.total !== request.expectedTotal ||
    !Array.isArray(order.lines)
  ) {
    throw new Error(
      'Order response could not be verified.'
    );
  }

  return order;
}
