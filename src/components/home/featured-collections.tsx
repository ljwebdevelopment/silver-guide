import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/data/categories";
import { LifestyleImage } from "@/components/ui/lifestyle-image";
import { SectionHeading } from "@/components/ui/section-heading";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { categoryIcons } from "@/lib/category-icons";

const featuredSlugs = ["watches", "wallets", "sunglasses", "chains"] as const;

export function FeaturedCollections() {
  const featured = categories.filter((c) => featuredSlugs.includes(c.slug as (typeof featuredSlugs)[number]));

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Shop by Category" title="Find your everyday carry" align="center" className="mx-auto mb-14" />
        </Reveal>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {featured.map((c, i) => {
            const Icon = categoryIcons[c.slug];
            return (
              <Reveal key={c.slug} delay={i * 0.08}>
                <Link href={`/shop/${c.slug}`} className="group relative block aspect-[3/4] overflow-hidden">
                  <LifestyleImage
                    seed={`collection-${c.slug}`}
                    alt={c.name}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105"
                  />
                  <Icon
                    strokeWidth={0.6}
                    className="absolute left-1/2 top-[42%] h-2/5 w-2/5 -translate-x-1/2 -translate-y-1/2 text-gold-soft/25 transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5">
                    <span className="font-display text-lg text-white">{c.name}</span>
                    <ArrowUpRight className="h-4 w-4 text-white/80 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
