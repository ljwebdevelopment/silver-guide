"use client";

import { useRecentlyViewedStore } from "@/lib/store/recently-viewed-store";
import { getProductBySlug } from "@/lib/data/products";
import { useMounted } from "@/lib/use-mounted";
import { RelatedProducts } from "@/components/product/related-products";

export function RecentlyViewed({ excludeSlug }: { excludeSlug?: string }) {
  const slugs = useRecentlyViewedStore((s) => s.slugs);
  const mounted = useMounted();

  if (!mounted) return null;

  const products = slugs
    .filter((s) => s !== excludeSlug)
    .map((s) => getProductBySlug(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 4);

  if (!products.length) return null;

  return <RelatedProducts products={products} title="Recently Viewed" />;
}
