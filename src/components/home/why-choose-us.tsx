import { Gem, Truck, ShieldCheck, Undo2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const points = [
  {
    icon: Gem,
    title: "Materials that matter",
    body: "316L stainless steel, full-grain leather, titanium and tungsten — every material is named on the product page, no vague marketing language.",
  },
  {
    icon: Truck,
    title: "Tracked, worldwide shipping",
    body: "Every order ships with tracking from checkout to doorstep, so you're never left guessing where it is.",
  },
  {
    icon: ShieldCheck,
    title: "12-month warranty",
    body: "We stand behind what we make. Manufacturing defects are covered for a full year after delivery.",
  },
  {
    icon: Undo2,
    title: "30-day returns",
    body: "Try it for a month. If it's not right, send it back for a full refund — no restocking fee, no runaround.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Why Silver Guide" title="Built on substance, not hype" align="center" className="mx-auto mb-16" />
        </Reveal>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="text-center">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-gold/40">
                <p.icon className="h-6 w-6 text-gold" strokeWidth={1.25} />
              </div>
              <h3 className="mb-2 text-sm font-medium tracking-wide">{p.title}</h3>
              <p className="text-sm leading-relaxed text-gray-mid">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
