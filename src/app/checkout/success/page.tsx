"use client";

import { useEffect } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useCartStore } from "@/lib/store/cart-store";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";

export default function CheckoutSuccessPage() {
  const clear = useCartStore((s) => s.clear);

  useEffect(() => {
    clear();
  }, [clear]);

  return (
    <Container as="main" id="main-content" className="flex flex-1 flex-col">
      <div className="flex items-center justify-between py-10">
        <Link href="/" className="font-display text-lg tracking-[0.08em]">SILVER GUIDE</Link>
      </div>
      <div className="flex flex-1 flex-col items-center py-10 text-center">
        <CheckCircle2 className="h-12 w-12 text-gold" strokeWidth={1} />
        <h1 className="mt-6 font-display text-3xl">Order confirmed</h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-mid">
          Thank you for your order. A confirmation email with your receipt and
          tracking details is on its way. You can review your order any time
          from your account.
        </p>
        <div className="mt-8 flex gap-4">
          <LinkButton href="/account/orders" variant="outline">View Orders</LinkButton>
          <LinkButton href="/shop">Continue Shopping</LinkButton>
        </div>
        <p className="mt-10 text-xs text-gray-mid">
          Questions about your order? <Link href="/contact" className="underline underline-offset-4 hover:text-foreground">Contact support</Link>
        </p>
      </div>
    </Container>
  );
}
