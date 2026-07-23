import { generalFaqs } from "@/lib/data/faqs";
import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function FaqPreview() {
  return (
    <section className="py-20 sm:py-28">
      <Container className="max-w-3xl">
        <Reveal>
          <SectionHeading eyebrow="Questions" title="Frequently asked" align="center" className="mx-auto mb-12" />
        </Reveal>
        <Reveal delay={0.1}>
          <Accordion defaultOpen={[]}>
            {generalFaqs.slice(0, 5).map((faq) => (
              <AccordionItem key={faq.question} title={faq.question}>
                {faq.answer}
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
        <Reveal delay={0.15} className="mt-10 text-center">
          <LinkButton href="/faq" variant="outline">View All FAQs</LinkButton>
        </Reveal>
      </Container>
    </section>
  );
}
