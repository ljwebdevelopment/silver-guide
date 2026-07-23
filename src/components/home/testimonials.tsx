import { testimonials } from "@/lib/data/testimonials";
import { Rating } from "@/components/ui/rating";
import { SectionHeading } from "@/components/ui/section-heading";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function Testimonials() {
  return (
    <section className="bg-black py-20 text-white sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Customer Stories"
            title="Trusted by thousands of everyday carriers"
            align="center"
            className="mx-auto mb-16"
          />
        </Reveal>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.slice(0, 3).map((t, i) => (
            <Reveal key={t.id} delay={i * 0.1} className="flex flex-col gap-4 border border-white/10 p-7">
              <Rating value={t.rating} />
              <p className="text-sm leading-relaxed text-white/85">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-auto pt-2 text-xs text-white/60">
                <span className="font-medium text-white/90">{t.name}</span> · {t.location}
                <br />
                Purchased: {t.product}
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
