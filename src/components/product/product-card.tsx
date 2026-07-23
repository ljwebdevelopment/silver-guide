"use client";

import Link from "next/link";
import { Heart, Eye } from "lucide-react";
import { Product } from "@/lib/types";
import { ProductMedia } from "@/components/ui/product-media";
import { Rating } from "@/components/ui/rating";
import { Badge } from "@/components/ui/badge";
import { useWishlistStore } from "@/lib/store/wishlist-store";
import { useUiStore } from "@/lib/store/ui-store";
import { formatPrice, cn } from "@/lib/utils";

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const isWishlisted = useWishlistStore((s) => s.has(product.id));
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const openQuickView = useUiStore((s) => s.openQuickView);

  return (
    <div className={cn("group relative flex flex-col", className)}>
      <div className="relative aspect-[4/5] overflow-hidden">
        <Link href={`/product/${product.slug}`} className="block h-full w-full">
          <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
            <ProductMedia category={product.category} imageKey={product.images[0]} className="h-full w-full" />
          </div>
        </Link>

        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.newArrival && <Badge variant="gold">New</Badge>}
          {product.compareAtCents && <Badge>Sale</Badge>}
        </div>

        <button
          type="button"
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => toggleWishlist(product.id)}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center bg-background/90 text-charcoal opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 focus-visible:opacity-100"
        >
          <Heart className={cn("h-4 w-4", isWishlisted && "fill-gold text-gold")} />
        </button>

        <button
          type="button"
          onClick={() => openQuickView(product.slug)}
          className="absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-center gap-2 bg-background/95 py-2.5 text-[11px] font-medium tracking-[0.12em] uppercase opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100"
        >
          <Eye className="h-3.5 w-3.5" /> Quick View
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-1">
        <Link href={`/product/${product.slug}`} className="text-sm font-medium transition-colors hover:text-gold">
          {product.name}
        </Link>
        <Rating value={product.rating} count={product.reviewCount} />
        <div className="flex items-center gap-2 text-sm">
          <span>{formatPrice(product.priceCents)}</span>
          {product.compareAtCents && (
            <span className="text-gray-mid line-through">{formatPrice(product.compareAtCents)}</span>
          )}
        </div>
      </div>
    </div>
  );
}
