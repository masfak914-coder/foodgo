
import { create } from 'zustand';

import {
  persist,
  createJSONStorage,
} from 'zustand/middleware';

import AsyncStorage from '@react-native-async-storage/async-storage';

import type { MenuItem } from '../types/menu';
import type { CheckoutRequest } from '../types/order';

export interface CartLine {
  item: MenuItem;
  quantity: number;
}

interface CartState {
  items: CartLine[];
  pending: CheckoutRequest | null;
  lastOrderId: string | null;

  addToCart: (item: MenuItem, quantity: number) => void;
  increaseQuantity: (id: string) => void;
  decreaseQuantity: (id: string) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;

  beginCheckout: (request: CheckoutRequest) => void;
  releaseCheckout: (id: string) => void;
  finishCheckout: (id: string, orderId: string) => void;
}

let writes: Promise<unknown> = Promise.resolve();

function queueWrite(action: () => Promise<unknown>) {
  writes = writes
    .catch(() => undefined)
    .then(action);

  return writes.then(
    () => undefined,
    () => undefined
  );
}

export async function flushCart() {
  await writes;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      pending: null,
      lastOrderId: null,

      addToCart: (item, quantity) => {
        if (
          !item.available ||
          !Number.isSafeInteger(quantity) ||
          quantity < 1
        ) {
          return;
        }

        set((state) => {
          if (state.pending) return state;

          const existing = state.items.find(
            (line) => line.item.id === item.id
          );

          if (existing) {
            return {
              items: state.items.map((line) =>
                line.item.id === item.id
                  ? {
                      ...line,
                      quantity: Math.min(
                        1000,
                        line.quantity + quantity
                      ),
                    }
                  : line
              ),
            };
          }

          return {
            items: [
              ...state.items,
              {
                item,
                quantity: Math.min(1000, quantity),
              },
            ],
          };
        });
      },

      increaseQuantity: (id) =>
        set((state) =>
          state.pending
            ? state
            : {
                items: state.items.map((line) =>
                  line.item.id === id
                    ? {
                        ...line,
                        quantity: Math.min(
                          1000,
                          line.quantity + 1
                        ),
                      }
                    : line
                ),
              }
        ),

      decreaseQuantity: (id) =>
        set((state) =>
          state.pending
            ? state
            : {
                items: state.items.map((line) =>
                  line.item.id === id
                    ? {
                        ...line,
                        quantity: Math.max(
                          1,
                          line.quantity - 1
                        ),
                      }
                    : line
                ),
              }
        ),

      removeItem: (id) =>
        set((state) =>
          state.pending
            ? state
            : {
                items: state.items.filter(
                  (line) => line.item.id !== id
                ),
              }
        ),

      clearCart: () =>
        set((state) =>
          state.pending
            ? state
            : { items: [] }
        ),

      beginCheckout: (request) =>
        set((state) => ({
          pending: state.pending ?? request,
        })),

      releaseCheckout: (id) =>
        set((state) =>
          state.pending?.requestId === id
            ? { pending: null }
            : state
        ),

      finishCheckout: (id, orderId) =>
        set((state) =>
          state.pending?.requestId === id
            ? {
                pending: null,
                items: [],
                lastOrderId: orderId,
              }
            : state
        ),
    }),

    {
      name: 'foodgo-cart',

      storage: createJSONStorage(() => ({
        getItem: (name) =>
          AsyncStorage.getItem(name),

        setItem: (name, value) =>
          queueWrite(() =>
            AsyncStorage.setItem(name, value)
          ),

        removeItem: (name) =>
          queueWrite(() =>
            AsyncStorage.removeItem(name)
          ),
      })),

      partialize: (state) => ({
        items: state.items,
        pending: state.pending,
        lastOrderId: state.lastOrderId,
      }),

      skipHydration: true,
    }
  )
);
