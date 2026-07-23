import { getBestSellers } from "@/lib/data/products";
import { ProductCard } from "@/components/product/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function BestSellers() {
  const products = getBestSellers().slice(0, 4);

  return (
    <section className="border-t border-border-subtle py-20 sm:py-28">
      <Container>
        <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <SectionHeading eyebrow="Fan Favorites" title="Best sellers" />
          </Reveal>
          <Reveal delay={0.1}>
            <LinkButton href="/best-sellers" variant="outline">Shop All</LinkButton>
          </Reveal>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {products.map((product, i) => (
            <Reveal key={product.id} delay={i * 0.06}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
