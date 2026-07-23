import type { Metadata } from "next";
import { generalFaqs } from "@/lib/data/faqs";
import { PageHeader } from "@/components/ui/page-header";
import { Container } from "@/components/ui/container";
import { Accordion, AccordionItem } from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about shipping, returns, materials, and payment.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <PageHeader eyebrow="Support" title="Frequently Asked Questions" />
      <Container className="max-w-3xl py-16">
        <Accordion>
          {generalFaqs.map((faq) => (
            <AccordionItem key={faq.question} title={faq.question}>
              {faq.answer}
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </>
  );
}
