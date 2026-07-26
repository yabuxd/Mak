"use client";

import { create } from "zustand";
import { DELIVERY_FEE, type Product } from "@/lib/mock-data";

export type PaymentMethod = "Cash on Delivery" | "Telebirr" | "Card";

export type CartItem = {
  product: Product;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  address: string;
  paymentMethod: PaymentMethod;
  lastOrderId: string | null;
  pulse: boolean;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  setAddress: (address: string) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  clearCart: () => void;
  placeOrder: () => string;
  subtotal: () => number;
  total: () => number;
  itemCount: () => number;
};

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  address: "Bole, Addis Ababa, Ethiopia",
  paymentMethod: "Cash on Delivery",
  lastOrderId: null,
  pulse: false,
  drawerOpen: false,

  openDrawer: () => set({ drawerOpen: true }),
  closeDrawer: () => set({ drawerOpen: false }),

  addItem: (product) => {
    const existing = get().items.find((i) => i.product.id === product.id);
    if (existing) {
      set({
        items: get().items.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        ),
        pulse: true,
      });
    } else {
      set({ items: [...get().items, { product, quantity: 1 }], pulse: true });
    }
    setTimeout(() => set({ pulse: false }), 400);
  },

  removeItem: (productId) => {
    set({ items: get().items.filter((i) => i.product.id !== productId) });
  },

  setQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(productId);
      return;
    }
    set({
      items: get().items.map((i) =>
        i.product.id === productId ? { ...i, quantity } : i
      ),
    });
  },

  setAddress: (address) => set({ address }),
  setPaymentMethod: (paymentMethod) => set({ paymentMethod }),

  clearCart: () => set({ items: [] }),

  placeOrder: () => {
    const id = `ORD-${1043 + Math.floor(Math.random() * 50)}`;
    set({ lastOrderId: id, items: [], drawerOpen: false });
    return id;
  },

  subtotal: () =>
    get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),

  total: () => {
    const sub = get().subtotal();
    return sub > 0 ? sub + DELIVERY_FEE : 0;
  },

  itemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
}));
