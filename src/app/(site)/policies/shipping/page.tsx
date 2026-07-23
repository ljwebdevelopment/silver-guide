import type { Metadata } from "next";
import { PolicyLayout } from "@/components/policy/policy-layout";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description: "Shipping timelines, costs, and tracking information for Silver Guide orders.",
  alternates: { canonical: "/policies/shipping" },
};

export default function ShippingPolicyPage() {
  return (
    <PolicyLayout
      eyebrow="Policies"
      title="Shipping Policy"
      updated="July 1, 2026"
      sections={[
        {
          heading: "Processing Time",
          body: [
            "Orders are processed within 1–3 business days of purchase. During high-volume periods (holidays, major sales), processing may take up to 5 business days.",
            "You'll receive an email confirmation as soon as your order is placed, and a second email with tracking information once it ships.",
          ],
        },
        {
          heading: "Shipping Times",
          body: [
            "Standard shipping typically takes 7–14 business days after processing, depending on your destination. Expedited shipping options are available at checkout for most locations and typically arrive in 3–7 business days.",
            "These are estimates, not guarantees — carrier delays, customs processing, and severe weather can occasionally extend delivery windows.",
          ],
        },
        {
          heading: "Shipping Costs",
          body: [
            "Shipping is complimentary on all orders over $75. Orders under that threshold have a flat shipping rate calculated at checkout based on destination and package weight.",
          ],
        },
        {
          heading: "International Orders",
          body: [
            "We ship to most countries worldwide. International orders may be subject to customs fees, import duties, and taxes levied by the destination country — these are the responsibility of the customer and are not included in your order total.",
          ],
        },
        {
          heading: "Order Tracking",
          body: [
            "Once your order ships, you can track it any time from the tracking link in your shipping confirmation email, or from Account > Track Order.",
          ],
        },
        {
          heading: "Lost or Delayed Packages",
          body: [
            "If your tracking shows no movement for more than 10 business days, or your package is marked delivered but hasn't arrived, contact support@silverguide.com and we'll investigate with the carrier on your behalf.",
          ],
        },
      ]}
    />
  );
}
