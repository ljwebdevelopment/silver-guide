import type { Metadata } from "next";
import { PolicyLayout } from "@/components/policy/policy-layout";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms and conditions governing your use of Silver Guide and any purchases made on this site.",
  alternates: { canonical: "/policies/terms" },
};

export default function TermsPage() {
  return (
    <PolicyLayout
      eyebrow="Policies"
      title="Terms of Service"
      updated="July 1, 2026"
      sections={[
        {
          heading: "Agreement to Terms",
          body: [
            `By accessing or using ${siteConfig.name} ("we," "us," "our"), you agree to be bound by these Terms of Service. If you do not agree, please do not use this site.`,
          ],
        },
        {
          heading: "Orders & Payment",
          body: [
            "All orders are subject to acceptance and availability. We reserve the right to refuse or cancel any order for reasons including suspected fraud, pricing errors, or inventory issues — in which case any payment collected will be refunded in full.",
            "Prices are listed in USD and are subject to change without notice. Payment is processed securely through Stripe at the time of order.",
          ],
        },
        {
          heading: "Product Descriptions",
          body: [
            "We make every effort to accurately describe and display our products, including materials and dimensions. Minor variations in color or finish may occur due to display settings or natural material variation (e.g., leather grain).",
          ],
        },
        {
          heading: "Intellectual Property",
          body: [
            `All content on this site — including text, graphics, logos, and images — is the property of ${siteConfig.name} or its licensors and is protected by applicable intellectual property laws. You may not reproduce or use this content without our written permission.`,
          ],
        },
        {
          heading: "User Accounts",
          body: [
            "You're responsible for maintaining the confidentiality of your account credentials and for all activity under your account. Notify us immediately of any unauthorized use.",
          ],
        },
        {
          heading: "Limitation of Liability",
          body: [
            `To the fullest extent permitted by law, ${siteConfig.name} is not liable for any indirect, incidental, or consequential damages arising from your use of this site or our products, beyond the purchase price of the item in question.`,
          ],
        },
        {
          heading: "Governing Law",
          body: [
            "These Terms are governed by the laws of the jurisdiction in which our company is registered, without regard to conflict-of-law principles.",
          ],
        },
        {
          heading: "Changes to These Terms",
          body: [
            "We may update these Terms from time to time. Continued use of the site after changes are posted constitutes acceptance of the revised Terms.",
          ],
        },
      ]}
    />
  );
}
