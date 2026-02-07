"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { Money, Product } from "@/lib/types";

export type CartLine = {
  product_id: string;
  handle: string;
  name: string;
  price: Money;
  qty: number;
};

type CartState = {
  lines: CartLine[];
  add: (product: Product, qty?: number) => void;
  updateQty: (productId: string, qty: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
  subtotal: () => Money;
  count: () => number;
};

function money(amount: number): Money {
  return { amount, currency: "EUR" };
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      add: (product, qty = 1) => {
        const current = get().lines;
        const existing = current.find((l) => l.product_id === product.id);
        if (existing) {
          set({
            lines: current.map((l) =>
              l.product_id === product.id ? { ...l, qty: Math.max(1, l.qty + qty) } : l,
            ),
          });
          return;
        }

        set({
          lines: [
            ...current,
            {
              product_id: product.id,
              handle: product.handle,
              name: product.name,
              price: product.price,
              qty: Math.max(1, qty),
            },
          ],
        });
      },
      updateQty: (productId, qty) => {
        const nextQty = Math.max(0, Math.floor(qty));
        if (nextQty === 0) {
          set({ lines: get().lines.filter((l) => l.product_id !== productId) });
          return;
        }
        set({
          lines: get().lines.map((l) => (l.product_id === productId ? { ...l, qty: nextQty } : l)),
        });
      },
      remove: (productId) => set({ lines: get().lines.filter((l) => l.product_id !== productId) }),
      clear: () => set({ lines: [] }),
      subtotal: () => {
        const total = get().lines.reduce((acc, l) => acc + l.price.amount * l.qty, 0);
        return money(total);
      },
      count: () => get().lines.reduce((acc, l) => acc + l.qty, 0),
    }),
    {
      name: "atlas_cart_v1",
      storage: createJSONStorage(() => localStorage),
      version: 1,
    },
  ),
);
