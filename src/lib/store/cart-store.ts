"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartLine } from "@/lib/types";
import { products } from "@/lib/data/products";

interface CartState {
  lines: CartLine[];
  discountCode: string | null;
  discountPercent: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  addLine: (productId: string, variantId: string, quantity?: number) => void;
  removeLine: (productId: string, variantId: string) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  applyDiscount: (code: string) => { success: boolean; message: string };
  clearDiscount: () => void;
  clear: () => void;
}

const VALID_CODES: Record<string, number> = {
  WELCOME10: 10,
  SUMMER15: 15,
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      discountCode: null,
      discountPercent: 0,
      isOpen: false,
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),
      addLine: (productId, variantId, quantity = 1) => {
        const lines = [...get().lines];
        const existing = lines.find(
          (l) => l.productId === productId && l.variantId === variantId,
        );
        if (existing) {
          existing.quantity += quantity;
        } else {
          lines.push({ productId, variantId, quantity });
        }
        set({ lines, isOpen: true });
      },
      removeLine: (productId, variantId) => {
        set({
          lines: get().lines.filter(
            (l) => !(l.productId === productId && l.variantId === variantId),
          ),
        });
      },
      updateQuantity: (productId, variantId, quantity) => {
        if (quantity <= 0) {
          get().removeLine(productId, variantId);
          return;
        }
        set({
          lines: get().lines.map((l) =>
            l.productId === productId && l.variantId === variantId
              ? { ...l, quantity }
              : l,
          ),
        });
      },
      applyDiscount: (code) => {
        const normalized = code.trim().toUpperCase();
        const percent = VALID_CODES[normalized];
        if (!percent) {
          return { success: false, message: "That code isn't valid or has expired." };
        }
        set({ discountCode: normalized, discountPercent: percent });
        return { success: true, message: `${percent}% off applied.` };
      },
      clearDiscount: () => set({ discountCode: null, discountPercent: 0 }),
      clear: () => set({ lines: [], discountCode: null, discountPercent: 0 }),
    }),
    { name: "silverguide-cart" },
  ),
);

export function getCartDetails(lines: CartLine[]) {
  return lines
    .map((line) => {
      const product = products.find((p) => p.id === line.productId);
      if (!product) return null;
      const variant = product.variants.find((v) => v.id === line.variantId);
      if (!variant) return null;
      const unitPrice = variant.priceCents ?? product.priceCents;
      return { line, product, variant, unitPrice, lineTotal: unitPrice * line.quantity };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
}
