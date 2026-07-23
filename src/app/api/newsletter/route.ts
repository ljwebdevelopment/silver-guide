import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({ email: z.string().email() });

/**
 * Newsletter signup endpoint. Currently validates and acknowledges the
 * submission; wire up an ESP (Klaviyo, Mailchimp, etc.) here by posting
 * `email` to their API once credentials are available.
 */
export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  return NextResponse.json({ success: true });
}
