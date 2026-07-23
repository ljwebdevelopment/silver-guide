"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ShoppingBag, ShieldCheck } from "lucide-react";
import { useCartStore, getCartDetails } from "@/lib/store/cart-store";
import { CartItem } from "@/components/cart/cart-item";
import { DiscountCode } from "@/components/cart/discount-code";
import { ShippingCalculator } from "@/components/cart/shipping-calculator";
import { CrossSells } from "@/components/cart/cross-sells";
import { Button, LinkButton } from "@/components/ui/button";
import { formatPrice, estimateDeliveryWindow } from "@/lib/utils";

export function CartDrawer() {
  const isOpen = useCartStore((s) => s.isOpen);
  const close = useCartStore((s) => s.close);
  const lines = useCartStore((s) => s.lines);
  const discountPercent = useCartStore((s) => s.discountPercent);
  const [loading, setLoading] = useState(false);

  const details = getCartDetails(lines);
  const subtotal = details.reduce((sum, d) => sum + d.lineTotal, 0);
  const discount = Math.round((subtotal * discountPercent) / 100);
  const total = subtotal - discount;
  const freeShippingThreshold = 7500;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  async function handleCheckout() {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        window.location.href = "/checkout";
      }
    } catch {
      window.location.href = "/checkout";
    } finally {
      setLoading(false);
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] bg-overlay"
            onClick={close}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-label="Shopping cart"
            className="fixed inset-y-0 right-0 z-[100] flex w-full max-w-md flex-col bg-background shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border-subtle p-5">
              <h2 className="flex items-center gap-2 font-display text-lg">
                <ShoppingBag className="h-4 w-4" /> Your Bag ({details.length})
              </h2>
              <button type="button" aria-label="Close cart" onClick={close}>
                <X className="h-5 w-5" />
              </button>
            </div>

            {details.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
                <ShoppingBag className="h-10 w-10 text-gray-mid" strokeWidth={1} />
                <p className="text-sm text-gray-mid">Your bag is empty.</p>
                <LinkButton href="/shop" variant="outline">
                  Continue Shopping
                </LinkButton>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto">
                {remainingForFreeShipping > 0 ? (
                  <p className="bg-surface-muted px-5 py-2.5 text-center text-xs text-gray-mid">
                    Add <strong className="text-foreground">{formatPrice(remainingForFreeShipping)}</strong> more for free shipping
                  </p>
                ) : (
                  <p className="bg-surface-muted px-5 py-2.5 text-center text-xs text-gold">
                    You&rsquo;ve unlocked free shipping
                  </p>
                )}

                <div className="divide-y divide-border-subtle px-5">
                  {details.map((d) => (
                    <CartItem
                      key={`${d.product.id}-${d.variant.id}`}
                      product={d.product}
                      variant={d.variant}
                      quantity={d.line.quantity}
                      unitPrice={d.unitPrice}
                    />
                  ))}
                </div>

                <div className="space-y-4 px-5 py-5">
                  <DiscountCode />
                  <ShippingCalculator />
                </div>

                <CrossSells />
              </div>
            )}

            {details.length > 0 && (
              <div className="border-t border-border-subtle p-5">
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="text-gray-mid">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="mb-1 flex items-center justify-between text-sm text-gold">
                    <span>Discount</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="mb-4 flex items-center justify-between text-base font-medium">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <p className="mb-4 text-xs text-gray-mid">
                  Estimated delivery: <strong className="text-foreground">{estimateDeliveryWindow()}</strong>
                </p>
                <Button className="w-full" size="lg" onClick={handleCheckout} disabled={loading}>
                  {loading ? "Redirecting…" : "Checkout"}
                </Button>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-gray-mid">
                  <ShieldCheck className="h-3.5 w-3.5" /> Secure checkout via Stripe
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
