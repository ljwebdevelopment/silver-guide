import type { Metadata } from "next";
import { PolicyLayout } from "@/components/policy/policy-layout";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Silver Guide collects, uses, and protects your personal information.",
  alternates: { canonical: "/policies/privacy" },
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout
      eyebrow="Policies"
      title="Privacy Policy"
      updated="July 1, 2026"
      sections={[
        {
          heading: "Information We Collect",
          body: [
            "When you place an order, create an account, or contact us, we collect information such as your name, email address, shipping address, phone number, and order history. We do not collect or store full payment card numbers — those are handled directly by our payment processor, Stripe.",
            "We also collect limited technical data automatically, such as browser type, device information, and pages visited, to help us improve the site.",
          ],
        },
        {
          heading: "How We Use Your Information",
          body: [
            "We use your information to process and fulfill orders, communicate order and shipping updates, respond to support requests, and — if you've opted in — send occasional marketing emails about new arrivals and promotions.",
            "Order details (name, shipping address, and items purchased) are shared with our fulfillment partner, CJ Dropshipping, solely for the purpose of shipping your order to you.",
          ],
        },
        {
          heading: "Cookies & Tracking",
          body: [
            `${siteConfig.name} uses cookies and similar technologies to remember your cart, preferences (like theme), and to understand how visitors use the site through analytics tools. You can disable cookies in your browser settings, though some site features may not function correctly as a result.`,
          ],
        },
        {
          heading: "Sharing Your Information",
          body: [
            "We do not sell your personal information. We share data only with service providers who help us operate the store — payment processing (Stripe), order fulfillment (CJ Dropshipping), and email delivery — each bound by their own confidentiality obligations.",
          ],
        },
        {
          heading: "Your Rights",
          body: [
            "You can request access to, correction of, or deletion of your personal data at any time by emailing privacy@silverguide.com. Residents of certain jurisdictions (including the EU/EEA and California) have additional rights under GDPR and CCPA, which we honor upon verified request.",
          ],
        },
        {
          heading: "Data Security",
          body: [
            "We use industry-standard security measures, including encrypted connections (SSL/TLS) and PCI-compliant payment processing, to protect your information. No method of transmission over the internet is 100% secure, but we work to protect your data at every step.",
          ],
        },
        {
          heading: "Contact Us",
          body: [
            "Questions about this policy? Email privacy@silverguide.com.",
          ],
        },
      ]}
    />
  );
}
