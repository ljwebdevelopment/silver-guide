import Stripe from "stripe";

/**
 * Server-only Stripe client. STRIPE_SECRET_KEY must be set in the
 * environment for checkout session creation and webhook verification to
 * work; until then, `getStripe()` throws a clear error rather than
 * silently failing at the API boundary.
 */
let stripeSingleton: Stripe | null = null;

export function getStripe(): Stripe {
  if (stripeSingleton) return stripeSingleton;

  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    throw new Error(
      "STRIPE_SECRET_KEY is not configured. Add it to your environment to enable checkout.",
    );
  }

  stripeSingleton = new Stripe(secretKey, {
    apiVersion: "2026-06-24.dahlia",
  });
  return stripeSingleton;
}

export interface CheckoutLineInput {
  name: string;
  description?: string;
  image?: string;
  unitAmountCents: number;
  quantity: number;
}

/**
 * Builds a Stripe Checkout Session for the current cart. Stripe Checkout
 * natively supports card, Apple Pay, Google Pay, and (with PayPal enabled
 * on the Stripe account) PayPal — all surfaced automatically as
 * `payment_method_types: ["card", "paypal"]` plus wallet detection in the
 * browser, so no separate wallet integration code is required here.
 */
export async function createCheckoutSession(
  lines: CheckoutLineInput[],
  opts: { successUrl: string; cancelUrl: string; discountPercent?: number },
) {
  const stripe = getStripe();

  const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] = lines.map((line) => ({
    quantity: line.quantity,
    price_data: {
      currency: "usd",
      unit_amount: line.unitAmountCents,
      product_data: {
        name: line.name,
        description: line.description,
        images: line.image ? [line.image] : undefined,
      },
    },
  }));

  return stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card", "paypal"],
    line_items,
    shipping_address_collection: { allowed_countries: ["US", "CA", "GB", "AU"] },
    automatic_tax: { enabled: false },
    success_url: opts.successUrl,
    cancel_url: opts.cancelUrl,
  });
}

export function constructWebhookEvent(payload: string | Buffer, signature: string) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    throw new Error("STRIPE_WEBHOOK_SECRET is not configured.");
  }
  return stripe.webhooks.constructEvent(payload, signature, secret);
}
