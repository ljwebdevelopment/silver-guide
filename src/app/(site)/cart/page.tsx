"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingBag, ShieldCheck } from "lucide-react";
import { useCartStore, getCartDetails } from "@/lib/store/cart-store";
import { CartItem } from "@/components/cart/cart-item";
import { DiscountCode } from "@/components/cart/discount-code";
import { ShippingCalculator } from "@/components/cart/shipping-calculator";
import { CrossSells } from "@/components/cart/cross-sells";
import { PageHeader } from "@/components/ui/page-header";
import { Container } from "@/components/ui/container";
import { Button, LinkButton } from "@/components/ui/button";
import { formatPrice, estimateDeliveryWindow } from "@/lib/utils";

export default function CartPage() {
  const lines = useCartStore((s) => s.lines);
  const discountPercent = useCartStore((s) => s.discountPercent);
  const [loading, setLoading] = useState(false);

  const details = getCartDetails(lines);
  const subtotal = details.reduce((sum, d) => sum + d.lineTotal, 0);
  const discount = Math.round((subtotal * discountPercent) / 100);
  const total = subtotal - discount;

  async function handleCheckout() {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines }),
      });
      const data = await res.json();
      window.location.href = data.url ?? "/checkout";
    } catch {
      window.location.href = "/checkout";
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <PageHeader eyebrow="Your Order" title="Shopping Bag" />
      <Container className="py-14">
        {details.length === 0 ? (
          <div className="flex flex-col items-center gap-4 py-20 text-center">
            <ShoppingBag className="h-10 w-10 text-gray-mid" strokeWidth={1} />
            <p className="text-sm text-gray-mid">Your bag is empty.</p>
            <LinkButton href="/shop">Continue Shopping</LinkButton>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_380px]">
            <div className="divide-y divide-border-subtle">
              {details.map((d) => (
                <CartItem key={`${d.product.id}-${d.variant.id}`} product={d.product} variant={d.variant} quantity={d.line.quantity} unitPrice={d.unitPrice} />
              ))}
            </div>

            <div className="flex flex-col gap-6">
              <div className="border border-border-subtle p-6">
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
                <div className="mb-5 flex items-center justify-between border-t border-border-subtle pt-3 text-base font-medium">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <Button className="w-full" size="lg" onClick={handleCheckout} disabled={loading}>
                  {loading ? "Redirecting…" : "Proceed to Checkout"}
                </Button>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-gray-mid">
                  <ShieldCheck className="h-3.5 w-3.5" /> Secure checkout via Stripe
                </p>
                <p className="mt-2 text-center text-xs text-gray-mid">
                  Estimated delivery: <strong className="text-foreground">{estimateDeliveryWindow()}</strong>
                </p>
              </div>

              <DiscountCode />
              <ShippingCalculator />
              <div className="border border-border-subtle">
                <CrossSells />
              </div>
            </div>
          </div>
        )}
        <p className="mt-10 text-center text-xs text-gray-mid">
          Need help? <Link href="/contact" className="underline underline-offset-4 hover:text-foreground">Contact us</Link>
        </p>
      </Container>
    </>
  );
}
