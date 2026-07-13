import { create } from 'zustand';
import { Product } from '../services/productService';

interface CartItem { product: Product; quantity: number; }
interface CartState {
  items: CartItem[];
  addItem: (p: Product) => void;
  removeItem: (id: number) => void;
  clearCart: () => void;
  total: () => number;
  itemCount: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  addItem: (product) => {
    if (get().items.find((i) => i.product.id === product.id)) return;
    set((s) => ({ items: [...s.items, { product, quantity: 1 }] }));
  },
  removeItem: (productId) => set((s) => ({ items: s.items.filter((i) => i.product.id !== productId) })),
  clearCart: () => set({ items: [] }),
  total: () => get().items.reduce((sum, i) => sum + parseFloat(i.product.price), 0),
  itemCount: () => get().items.length,
}));
