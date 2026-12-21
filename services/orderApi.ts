
import { api } from './api';
import axios from 'axios';

import type {
  DeliveryStatus,
  TrackedOrder,
} from '../types/order';

let expireNext =
  process.env.EXPO_PUBLIC_DEMO_401 === '1';

function config(signal?: AbortSignal) {
  const token = expireNext
    ? 'expired-demo-token'
    : 'demo-token';

  expireNext = false;

  return {
    signal,
    headers: {
      Authorization: 'Bearer ' + token,
    },
  };
}

// Get customer order history
export async function getOrders(signal?: AbortSignal) {
  const response = await api.get<TrackedOrder[]>(
    '/me/orders',
    config(signal)
  );

  return response.data;
}

// Get individual order
export async function getOrder(
  id: string,
  signal?: AbortSignal
) {
  const response = await api.get<TrackedOrder>(
    '/orders/' + encodeURIComponent(id),
    config(signal)
  );

  return response.data;
}

// Error handling
export function orderError(error: unknown) {
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 401) {
      return 'Demo session expired. Tap Retry to reconnect.';
    }

    if (error.response?.status === 404) {
      return 'Order not found or access denied.';
    }
  }

  return 'Unable to load orders. Check your connection and retry.';
}

export const statusLabels: Record<
  DeliveryStatus,
  string
> = {
  CONFIRMED: 'Confirmed',
  PREPARING: 'Preparing',
  OUT_FOR_DELIVERY: 'Out for delivery',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
};

export function statusColor(
  status: DeliveryStatus
) {
  if (status === 'CANCELLED') {
    return '#B91C1C';
  }

  if (status === 'DELIVERED') {
    return '#166534';
  }

  return '#C74900';
}
