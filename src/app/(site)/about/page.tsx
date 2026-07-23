import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { LifestyleImage } from "@/components/ui/lifestyle-image";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { Testimonials } from "@/components/home/testimonials";

export const metadata: Metadata = {
  title: "About Us",
  description: "Silver Guide is built on the idea that good design shouldn't cost a fortune. Learn about our approach to materials, craft, and pricing.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="Our Story" title="Built for men who value substance over status" />

      <Container className="py-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="How We Started"
              title="Everyday essentials, without the luxury markup"
            />
            <div className="mt-6 flex flex-col gap-4 text-sm leading-relaxed text-gray-mid">
              <p>
                Silver Guide started with a simple frustration: the accessories
                that actually look and feel premium are usually locked behind
                a four-figure price tag, propped up more by a logo than by
                what&rsquo;s actually in your hands.
              </p>
              <p>
                We set out to build the opposite — pieces made from real
                materials (316L stainless steel, full-grain leather, titanium,
                tungsten) with the restrained, classic design language of the
                brands that inspired us, sold at a price that makes sense.
              </p>
              <p>
                No fake countdown timers, no &ldquo;limited edition&rdquo; gimmicks. Just
                a small, considered catalog of things you&rsquo;ll actually wear —
                watches, wallets, and jewelry built to be worn daily and
                replaced rarely.
              </p>
            </div>
          </div>
          <LifestyleImage seed="about-story" alt="Craftsman working with leather" className="aspect-[4/5] w-full" />
        </div>
      </Container>

      <WhyChooseUs />

      <Container className="py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          {[
            { stat: "50K+", label: "Orders shipped" },
            { stat: "4.8/5", label: "Average customer rating" },
            { stat: "30", label: "Day return window" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-4xl text-gold">{s.stat}</p>
              <p className="mt-2 text-sm text-gray-mid">{s.label}</p>
            </div>
          ))}
        </div>
      </Container>

      <Testimonials />
    </>
  );
}
