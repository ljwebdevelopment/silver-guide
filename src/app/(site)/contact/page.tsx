import type { Metadata } from "next";
import { Mail, MessageCircle, Clock } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Container } from "@/components/ui/container";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the Silver Guide team — order questions, returns, product questions and more.",
  alternates: { canonical: "/contact" },
};

const info = [
  { icon: Mail, title: "Email", body: "support@silverguide.com" },
  { icon: MessageCircle, title: "Live Chat", body: "Available Mon–Fri, 9am–6pm ET" },
  { icon: Clock, title: "Response Time", body: "Within 1 business day" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Get in Touch" title="Contact Us" description="Questions about an order, a product, or anything else — we're here to help." />
      <Container className="grid grid-cols-1 gap-14 py-16 lg:grid-cols-[1fr_320px]">
        <ContactForm />
        <div className="flex flex-col gap-6">
          {info.map((i) => (
            <div key={i.title} className="flex items-start gap-3 border border-border-subtle p-5">
              <i.icon className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} />
              <div>
                <p className="text-sm font-medium">{i.title}</p>
                <p className="text-sm text-gray-mid">{i.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
