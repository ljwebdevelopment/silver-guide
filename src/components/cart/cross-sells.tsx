"use client";

import { products } from "@/lib/data/products";
import { useCartStore } from "@/lib/store/cart-store";
import { ProductMedia } from "@/components/ui/product-media";
import { formatPrice } from "@/lib/utils";
import { Plus } from "lucide-react";

export function CrossSells() {
  const lines = useCartStore((s) => s.lines);
  const addLine = useCartStore((s) => s.addLine);
  const inCartIds = new Set(lines.map((l) => l.productId));

  const suggestions = products
    .filter((p) => p.bestSeller && !inCartIds.has(p.id))
    .slice(0, 3);

  if (!suggestions.length) return null;

  return (
    <div className="border-t border-border-subtle p-5">
      <p className="mb-3 text-xs font-medium tracking-[0.15em] uppercase text-gray-mid">You may also like</p>
      <div className="flex flex-col gap-3">
        {suggestions.map((product) => (
          <div key={product.id} className="flex items-center gap-3">
            <ProductMedia category={product.category} imageKey={product.images[0]} className="h-14 w-14 shrink-0" iconClassName="h-5 w-5" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium">{product.name}</p>
              <p className="text-xs text-gray-mid">{formatPrice(product.priceCents)}</p>
            </div>
            <button
              type="button"
              aria-label={`Add ${product.name} to cart`}
              onClick={() => addLine(product.id, product.variants[0].id, 1)}
              className="flex h-7 w-7 shrink-0 items-center justify-center border border-charcoal/30 hover:border-gold hover:text-gold"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
