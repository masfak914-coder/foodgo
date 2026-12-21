import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { MenuItem } from '../types/menu';

export interface CartLine {
  item: MenuItem;
  quantity: number;
}

interface CartState {
  items: CartLine[];
  addToCart: (item: MenuItem, quantity: number) => void;
  increaseQuantity: (id: string) => void;
  decreaseQuantity: (id: string) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      addToCart: (item, quantity) => {
        if (!item.available || !Number.isInteger(quantity) || quantity < 1) {
          return;
        }
        set((state) => {
          const existing = state.items.find((line) => line.item.id === item.id);
          // Retain the price when first added. Day 3 validates it with the server.
          if (existing) {
            return {
              items: state.items.map((line) =>
                line.item.id === item.id
                  ? { ...line, quantity: line.quantity + quantity }
                  : line
              ),
            };
          }
          return { items: [...state.items, { item, quantity }] };
        });
      },

      increaseQuantity: (id) => set((state) => ({
        items: state.items.map((line) =>
          line.item.id === id
            ? { ...line, quantity: line.quantity + 1 }
            : line
        ),
      })),

      decreaseQuantity: (id) => set((state) => ({
        items: state.items.map((line) =>
          line.item.id === id
            ? { ...line, quantity: Math.max(1, line.quantity - 1) }
            : line
        ),
      })),

      removeItem: (id) => set((state) => ({
        items: state.items.filter((line) => line.item.id !== id),
      })),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'foodgo-cart',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ items: state.items }),
      skipHydration: true,
    }
  )
);
