import { create } from 'zustand';
import { Product, CompanyOffer } from '../data/dummy';

export interface CartItem {
  product: Product;
  offer: CompanyOffer;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  addItem: (product: Product, offer: CompanyOffer) => void;
  removeItem: (productId: string, companyId: string) => void;
  clearCart: () => void;
  getTotal: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  addItem: (product, offer) => {
    set((state) => {
      const existingItem = state.items.find(
        (item) => item.product.id === product.id && item.offer.companyId === offer.companyId
      );
      if (existingItem) {
        return {
          items: state.items.map((item) =>
            item.product.id === product.id && item.offer.companyId === offer.companyId
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return { items: [...state.items, { product, offer, quantity: 1 }] };
    });
  },
  removeItem: (productId, companyId) => {
    set((state) => ({
      items: state.items.filter(
        (item) => !(item.product.id === productId && item.offer.companyId === companyId)
      ),
    }));
  },
  clearCart: () => set({ items: [] }),
  getTotal: () => {
    return get().items.reduce((total, item) => total + item.offer.price * item.quantity, 0);
  },
}));
