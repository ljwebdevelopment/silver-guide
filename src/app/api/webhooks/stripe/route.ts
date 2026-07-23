import { NextRequest, NextResponse } from "next/server";
import { constructWebhookEvent } from "@/lib/stripe";

/**
 * Stripe webhook receiver. On `checkout.session.completed`, this is the
 * point where a paid order is handed off to CJ Dropshipping for
 * fulfillment via createCjOrder(). Register this endpoint
 * (/api/webhooks/stripe) in the Stripe dashboard and set
 * STRIPE_WEBHOOK_SECRET to the signing secret it gives you.
 */
export async function POST(request: NextRequest) {
  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing signature." }, { status: 400 });
  }

  const payload = await request.text();

  let event;
  try {
    event = constructWebhookEvent(payload, signature);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Invalid webhook signature." },
      { status: 400 },
    );
  }

  if (event.type === "checkout.session.completed") {
    // TODO once persistence is wired up: look up the order tied to this
    // Checkout Session, then push it to CJ for fulfillment using
    // createCjOrder() from lib/cj-dropshipping.ts, e.g.:
    // await createCjOrder({ orderNumber, shippingAddress, items });
  }

  return NextResponse.json({ received: true });
}
