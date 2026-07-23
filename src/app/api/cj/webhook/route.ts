import { NextRequest, NextResponse } from "next/server";

/**
 * Receiver for CJ Dropshipping's order-status webhooks (shipped, in
 * transit, delivered, exception). Register this endpoint in the CJ
 * dashboard once CJ_API_EMAIL / CJ_API_KEY are configured.
 *
 * TODO once persistence is wired up: verify the payload, resolve it to a
 * local order by CJ order id, and update its status + tracking number so
 * Account > Order History and Tracking reflect live state.
 */
export async function POST(request: NextRequest) {
  const payload = await request.json().catch(() => null);

  if (!payload) {
    return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
  }

  return NextResponse.json({ received: true });
}
