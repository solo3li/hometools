import { create } from 'zustand';
import { Product } from '../data/dummy';

interface CompareState {
  products: Product[];
  addProduct: (product: Product) => void;
  removeProduct: (productId: string) => void;
  clearCompare: () => void;
}

export const useCompareStore = create<CompareState>((set) => ({
  products: [],
  addProduct: (product) => {
    set((state) => {
      if (state.products.find((p) => p.id === product.id)) return state;
      if (state.products.length >= 4) {
        // Can only compare up to 4 products, maybe remove first or just ignore
        const newProducts = [...state.products.slice(1), product];
        return { products: newProducts };
      }
      return { products: [...state.products, product] };
    });
  },
  removeProduct: (productId) => {
    set((state) => ({
      products: state.products.filter((p) => p.id !== productId),
    }));
  },
  clearCompare: () => set({ products: [] }),
}));
