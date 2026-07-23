import { Product } from "@/lib/types";
import { ProductCard } from "@/components/product/product-card";
import { SectionHeading } from "@/components/ui/section-heading";

export function RelatedProducts({ products, title = "You may also like" }: { products: Product[]; title?: string }) {
  if (!products.length) return null;

  return (
    <div>
      <SectionHeading title={title} className="mb-8" />
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
