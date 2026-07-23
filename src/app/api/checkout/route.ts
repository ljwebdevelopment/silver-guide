import { NextRequest, NextResponse } from "next/server";
import { createCheckoutSession } from "@/lib/stripe";
import { products } from "@/lib/data/products";

export interface CheckoutRequestLine {
  productId: string;
  variantId: string;
  quantity: number;
}

/**
 * Creates a Stripe Checkout Session for the cart passed in the request
 * body. The client redirects to the returned `url`. Requires
 * STRIPE_SECRET_KEY to be configured — see lib/stripe.ts.
 */
export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { lines: CheckoutRequestLine[] };

    if (!body.lines?.length) {
      return NextResponse.json({ error: "Cart is empty." }, { status: 400 });
    }

    const checkoutLines = body.lines.flatMap((line) => {
      const product = products.find((p) => p.id === line.productId);
      if (!product) return [];
      const variant = product.variants.find((v) => v.id === line.variantId);
      return [
        {
          name: `${product.name}${variant ? ` — ${variant.name}` : ""}`,
          description: product.tagline,
          unitAmountCents: variant?.priceCents ?? product.priceCents,
          quantity: line.quantity,
        },
      ];
    });

    if (!checkoutLines.length) {
      return NextResponse.json({ error: "No valid items in cart." }, { status: 400 });
    }

    const origin = request.nextUrl.origin;
    const session = await createCheckoutSession(checkoutLines, {
      successUrl: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${origin}/cart`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Checkout failed." },
      { status: 500 },
    );
  }
}
