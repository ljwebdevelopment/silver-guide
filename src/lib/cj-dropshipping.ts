/**
 * CJ Dropshipping integration layer.
 *
 * This module is the single boundary between our storefront and CJ's API.
 * Nothing outside this file should know about CJ's request/response shape —
 * everything is normalized to our own `Product` / `Order` types before it
 * leaves this module.
 *
 * Live wiring (not enabled yet):
 *   1. Set CJ_API_EMAIL / CJ_API_KEY in the environment.
 *   2. `getAccessToken()` exchanges them for a bearer token via
 *      POST /authentication/getAccessToken and caches it for its TTL.
 *   3. `syncProduct()` / `syncCatalog()` pull CJ's /product/query results and
 *      map them onto our `Product` shape (see mapCjProductToProduct).
 *   4. `createCjOrder()` is called from the Stripe webhook handler
 *      (see app/api/webhooks/stripe/route.ts) right after a payment succeeds,
 *      so every paid order is automatically pushed to CJ for fulfillment.
 *   5. `getCjOrderStatus()` / the CJ webhook receiver
 *      (see app/api/cj/webhook/route.ts) keep local order + tracking status
 *      in sync as CJ processes and ships the order.
 *
 * Until credentials are configured, every export here is a typed no-op /
 * mock so the rest of the app can be built and tested against a stable
 * interface.
 */

import { Product } from "@/lib/types";

const CJ_API_BASE = "https://developers.cjdropshipping.com/api2.0/v1";

export interface CjShippingAddress {
  name: string;
  phone: string;
  countryCode: string;
  province: string;
  city: string;
  address: string;
  zip: string;
}

export interface CjOrderPayload {
  orderNumber: string; // our internal order id, sent as CJ's `orderNumber`
  shippingAddress: CjShippingAddress;
  items: { cjProductId: string; cjVariantId: string; quantity: number }[];
}

export interface CjOrderResult {
  cjOrderId: string;
  status: "created" | "failed";
  message?: string;
}

let cachedToken: { value: string; expiresAt: number } | null = null;

async function getAccessToken(): Promise<string> {
  const email = process.env.CJ_API_EMAIL;
  const key = process.env.CJ_API_KEY;

  if (!email || !key) {
    throw new Error(
      "CJ Dropshipping credentials are not configured. Set CJ_API_EMAIL and CJ_API_KEY to enable live sourcing.",
    );
  }

  if (cachedToken && cachedToken.expiresAt > Date.now()) {
    return cachedToken.value;
  }

  const res = await fetch(`${CJ_API_BASE}/authentication/getAccessToken`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password: key }),
  });

  if (!res.ok) {
    throw new Error(`CJ auth failed: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();
  cachedToken = {
    value: data.data.accessToken,
    expiresAt: Date.now() + 1000 * 60 * 60 * 20, // tokens are valid ~24h; refresh a little early
  };
  return cachedToken.value;
}

/** Maps a raw CJ product record onto our normalized `Product` shape. */
function mapCjProductToProduct(cjProduct: Record<string, unknown>): Partial<Product> {
  // Intentionally left as a mapping stub — flesh out field-by-field against
  // CJ's /product/query response once an API key is available, matching
  // fields to lib/types.ts#Product (id, slug, images, variants, specs, etc).
  void cjProduct;
  return {};
}

/**
 * Pulls the latest data (price, stock, images) for a single CJ-sourced
 * product and returns it normalized. Falls back to `null` when CJ
 * credentials aren't configured, so callers can gracefully use cached /
 * local data instead.
 */
export async function syncProduct(cjProductId: string): Promise<Partial<Product> | null> {
  try {
    const token = await getAccessToken();
    const res = await fetch(
      `${CJ_API_BASE}/product/query?pid=${encodeURIComponent(cjProductId)}`,
      { headers: { "CJ-Access-Token": token } },
    );
    if (!res.ok) return null;
    const data = await res.json();
    return mapCjProductToProduct(data.data);
  } catch {
    return null;
  }
}

/**
 * Pushes a paid order to CJ Dropshipping for fulfillment. Call this from
 * the Stripe webhook handler once a `checkout.session.completed` /
 * `payment_intent.succeeded` event confirms payment.
 */
export async function createCjOrder(payload: CjOrderPayload): Promise<CjOrderResult> {
  try {
    const token = await getAccessToken();
    const res = await fetch(`${CJ_API_BASE}/shopping/order/createOrder`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "CJ-Access-Token": token,
      },
      body: JSON.stringify({
        orderNumber: payload.orderNumber,
        shippingAddress: payload.shippingAddress,
        products: payload.items.map((item) => ({
          vid: item.cjVariantId,
          quantity: item.quantity,
        })),
      }),
    });

    if (!res.ok) {
      return { cjOrderId: "", status: "failed", message: `CJ order create failed: ${res.status}` };
    }

    const data = await res.json();
    return { cjOrderId: data.data.orderId, status: "created" };
  } catch (err) {
    return {
      cjOrderId: "",
      status: "failed",
      message: err instanceof Error ? err.message : "Unknown CJ error",
    };
  }
}

/** Fetches live shipment/tracking status for a CJ order. */
export async function getCjOrderStatus(cjOrderId: string) {
  try {
    const token = await getAccessToken();
    const res = await fetch(
      `${CJ_API_BASE}/shopping/order/getOrderDetail?orderId=${encodeURIComponent(cjOrderId)}`,
      { headers: { "CJ-Access-Token": token } },
    );
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export const cjDropshipping = {
  syncProduct,
  createCjOrder,
  getCjOrderStatus,
};
