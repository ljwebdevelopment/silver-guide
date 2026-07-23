import { Container } from "@/components/ui/container";
import { NewsletterForm } from "@/components/home/newsletter";
import { Reveal } from "@/components/ui/reveal";

export function NewsletterSection() {
  return (
    <section className="border-t border-border-subtle bg-surface-muted py-20 sm:py-24">
      <Container className="text-center">
        <Reveal>
          <p className="mb-3 text-xs font-medium tracking-[0.25em] text-gold uppercase">Join the List</p>
          <h2 className="mx-auto max-w-xl font-display text-3xl leading-tight text-balance sm:text-4xl">
            Get 10% off your first order
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-gray-mid">
            New arrivals, restocks, and the occasional straight-talk guide to
            building a wardrobe that lasts. No spam, unsubscribe any time.
          </p>
          <div className="mx-auto mt-8 max-w-md">
            <NewsletterForm />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
