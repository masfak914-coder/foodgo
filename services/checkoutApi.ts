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

export async function validateCheckout(
  cart: CheckoutCart
) {
  const response = await api.post<Quote>(
    '/checkout/validate',
    cart,
    config
  );

  return response.data;
}

export async function createOrder(
  request: CheckoutRequest
) {
  const lostResponseEnabled =
    process.env.EXPO_PUBLIC_DEMO_LOST_RESPONSE === '1';

  console.log(
    'Lost Response Environment:',
    process.env.EXPO_PUBLIC_DEMO_LOST_RESPONSE
  );

  console.log(
    'Lost Response Enabled:',
    lostResponseEnabled
  );

  console.log(
    'Checkout Request ID:',
    request.requestId
  );

  const response = await api.post<Order>(
    '/orders',
    request,
    {
      headers: {
        ...config.headers,

        ...(lostResponseEnabled
          ? { 'X-Demo-Lose-Response': '1' }
          : {}),
      },
    }
  );

  console.log(
    'Order Response Status:',
    response.status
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