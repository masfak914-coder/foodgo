import { create } from 'zustand';
import { getMenu } from '../services/api';
import type { MenuItem } from '../types/menu';

type MenuStatus = 'idle' | 'loading' | 'ready' | 'error';

interface MenuState {
  items: MenuItem[];
  status: MenuStatus;
  error: string | null;
  loadMenu: () => Promise<void>;
}

export const useMenuStore = create<MenuState>((set, get) => ({
  items: [],
  status: 'idle',
  error: null,
  loadMenu: async () => {
    if (get().status === 'loading') return;
    set({ status: 'loading', error: null });
    try {
      const items = await getMenu();
      set({ items, status: 'ready' });
    } catch {
      set({
        status: 'error',
        error: 'Cannot connect to the menu. Check the backend and your network.',
      });
    }
  },
}));
