"use client";

import { useState } from "react";
import Link from "next/link";
import { Lock, ShieldCheck } from "lucide-react";
import { useCartStore, getCartDetails } from "@/lib/store/cart-store";
import { ProductMedia } from "@/components/ui/product-media";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { PaymentIcons } from "@/components/checkout/payment-icons";
import { formatPrice, estimateDeliveryWindow } from "@/lib/utils";

const countries = ["United States", "Canada", "United Kingdom", "Australia"];

export default function CheckoutPage() {
  const lines = useCartStore((s) => s.lines);
  const discountPercent = useCartStore((s) => s.discountPercent);
  const details = getCartDetails(lines);
  const subtotal = details.reduce((sum, d) => sum + d.lineTotal, 0);
  const discount = Math.round((subtotal * discountPercent) / 100);
  const shipping = subtotal >= 7500 || subtotal === 0 ? 0 : 900;
  const total = subtotal - discount + shipping;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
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
        setError(data.error ?? "Checkout is not configured yet. Add STRIPE_SECRET_KEY to enable payment.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (details.length === 0) {
    return (
      <main id="main-content" className="flex-1">
        <Container className="py-24 text-center">
          <p className="text-sm text-gray-mid">Your bag is empty.</p>
          <Link href="/shop" className="mt-4 inline-block text-sm underline underline-offset-4 hover:text-gold">
            Continue shopping
          </Link>
        </Container>
      </main>
    );
  }

  return (
    <Container id="main-content" className="py-10 sm:py-14" as="main">
      <div className="mb-10 flex items-center justify-between">
        <Link href="/" className="font-display text-lg tracking-[0.08em]">SILVER GUIDE</Link>
        <p className="flex items-center gap-1.5 text-xs text-gray-mid">
          <Lock className="h-3.5 w-3.5" /> Secure Checkout
        </p>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_400px]">
        <form onSubmit={handleSubmit} className="flex flex-col gap-10">
          <section>
            <h2 className="mb-4 text-xs font-medium tracking-[0.15em] uppercase">Contact</h2>
            <input required type="email" placeholder="Email address" aria-label="Email address" className="h-11 w-full border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold" />
          </section>

          <section>
            <h2 className="mb-4 text-xs font-medium tracking-[0.15em] uppercase">Shipping Address</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input required placeholder="First name" aria-label="First name" className="h-11 border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold" />
              <input required placeholder="Last name" aria-label="Last name" className="h-11 border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold" />
              <input required placeholder="Address" aria-label="Address" className="h-11 border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold sm:col-span-2" />
              <input placeholder="Apt, suite, etc. (optional)" aria-label="Apartment or suite" className="h-11 border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold sm:col-span-2" />
              <input required placeholder="City" aria-label="City" className="h-11 border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold" />
              <input required placeholder="State / Province" aria-label="State or province" className="h-11 border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold" />
              <input required placeholder="ZIP / Postal code" aria-label="ZIP or postal code" className="h-11 border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold" />
              <select required aria-label="Country" defaultValue={countries[0]} className="h-11 border border-border-subtle bg-transparent px-3 text-sm outline-none focus:border-gold">
                {countries.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-xs font-medium tracking-[0.15em] uppercase">Payment</h2>
            <p className="mb-3 text-xs text-gray-mid">
              You&rsquo;ll enter payment details on the next screen, hosted securely by Stripe. We never see or store your card information.
            </p>
            <PaymentIcons />
          </section>

          {error && <p className="text-xs text-red-500">{error}</p>}

          <Button type="submit" size="lg" disabled={loading}>
            {loading ? "Redirecting to secure payment…" : "Continue to Payment"}
          </Button>

          <p className="flex items-center gap-1.5 text-[11px] text-gray-mid">
            <ShieldCheck className="h-3.5 w-3.5 text-gold" /> 256-bit SSL encrypted checkout, powered by Stripe.
          </p>
        </form>

        <aside className="h-fit border border-border-subtle p-6">
          <h2 className="mb-4 text-xs font-medium tracking-[0.15em] uppercase">Order Summary</h2>
          <div className="flex flex-col gap-4">
            {details.map((d) => (
              <div key={`${d.product.id}-${d.variant.id}`} className="flex items-center gap-3">
                <div className="relative">
                  <ProductMedia category={d.product.category} imageKey={d.product.images[0]} className="h-14 w-14" iconClassName="h-5 w-5" />
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-charcoal text-[10px] text-background">
                    {d.line.quantity}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium">{d.product.name}</p>
                  <p className="text-xs text-gray-mid">{d.variant.name}</p>
                </div>
                <span className="text-xs">{formatPrice(d.lineTotal)}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-1.5 border-t border-border-subtle pt-4 text-sm">
            <div className="flex items-center justify-between text-gray-mid">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex items-center justify-between text-gold">
                <span>Discount</span>
                <span>-{formatPrice(discount)}</span>
              </div>
            )}
            <div className="flex items-center justify-between text-gray-mid">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
            </div>
            <div className="flex items-center justify-between border-t border-border-subtle pt-2 text-base font-medium">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
          <p className="mt-4 text-xs text-gray-mid">
            Estimated delivery: <strong className="text-foreground">{estimateDeliveryWindow()}</strong>
          </p>
        </aside>
      </div>
    </Container>
  );
}
