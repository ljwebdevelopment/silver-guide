import type { Metadata } from "next";
import { PolicyLayout } from "@/components/policy/policy-layout";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Our 30-day return and refund policy, including how to start a return and what's eligible.",
  alternates: { canonical: "/policies/refunds" },
};

export default function RefundPolicyPage() {
  return (
    <PolicyLayout
      eyebrow="Policies"
      title="Refund Policy"
      updated="July 1, 2026"
      sections={[
        {
          heading: "30-Day Returns",
          body: [
            "We offer a 30-day return window starting from the date your order is marked delivered. If you're not satisfied, start a return from Account > Returns and we'll email you a prepaid return label.",
          ],
        },
        {
          heading: "Eligibility",
          body: [
            "To be eligible for a return, items must be unworn, unused, and in their original packaging with all tags attached. Gift sets must be returned as a complete set.",
            "For hygiene reasons, we're unable to accept returns on earrings or other pierced jewelry once the packaging has been opened.",
          ],
        },
        {
          heading: "Refunds",
          body: [
            "Once your return is received and inspected, we'll process your refund to the original payment method within 5–7 business days. You'll receive an email confirmation once it's issued.",
            "Original shipping charges are non-refundable, except in cases where the return is due to our error (wrong item, defective product).",
          ],
        },
        {
          heading: "Exchanges",
          body: [
            "Need a different size or color? The fastest way is to return your original item for a refund and place a new order — this ensures you're not waiting on inventory availability during the exchange process.",
          ],
        },
        {
          heading: "Damaged or Defective Items",
          body: [
            "If your item arrives damaged or with a manufacturing defect, contact us within 7 days of delivery with photos of the issue. We'll cover return shipping and send a replacement or full refund at no cost to you.",
          ],
        },
        {
          heading: "Warranty Claims",
          body: [
            "Separately from returns, every purchase includes a 12-month warranty against manufacturing defects. If a defect appears after your return window has closed, reach out and we'll evaluate a repair, replacement, or partial refund.",
          ],
        },
      ]}
    />
  );
}
