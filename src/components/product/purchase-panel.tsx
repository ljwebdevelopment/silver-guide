"use client";

import { useEffect, useRef, useState } from "react";
import { Heart, Minus, Plus } from "lucide-react";
import { Product } from "@/lib/types";
import { Rating } from "@/components/ui/rating";
import { Button } from "@/components/ui/button";
import { ShippingEstimate } from "@/components/product/shipping-estimate";
import { useCartStore } from "@/lib/store/cart-store";
import { useWishlistStore } from "@/lib/store/wishlist-store";
import { formatPrice, cn } from "@/lib/utils";

export function PurchasePanel({ product }: { product: Product }) {
  const [variantId, setVariantId] = useState(product.variants[0]?.id);
  const [quantity, setQuantity] = useState(1);
  const [addedFlash, setAddedFlash] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [showSticky, setShowSticky] = useState(false);

  const addLine = useCartStore((s) => s.addLine);
  const isWishlisted = useWishlistStore((s) => s.has(product.id));
  const toggleWishlist = useWishlistStore((s) => s.toggle);

  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const price = variant?.priceCents ?? product.priceCents;
  const compareAt = variant?.compareAtCents ?? product.compareAtCents;
  const hasSwatches = product.variants.some((v) => v.swatch);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setShowSticky(!entry.isIntersecting), {
      rootMargin: "-72px 0px 0px 0px",
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function handleAdd() {
    if (!variant) return;
    addLine(product.id, variant.id, quantity);
    setAddedFlash(true);
    setTimeout(() => setAddedFlash(false), 1800);
  }

  return (
    <>
      <div className="flex flex-col gap-6">
        <div>
          <p className="text-xs tracking-[0.15em] text-gray-mid uppercase">{product.category.replace("-", " ")}</p>
          <h1 className="mt-1 font-display text-3xl leading-tight sm:text-4xl">{product.name}</h1>
          <p className="mt-2 text-sm text-gray-mid">{product.tagline}</p>
        </div>

        <div className="flex items-center gap-3">
          <Rating value={product.rating} count={product.reviewCount} />
          {!product.variants.some((v) => v.inStock) && (
            <span className="text-xs font-medium text-red-500">Out of Stock</span>
          )}
        </div>

        <div className="flex items-baseline gap-3">
          <span className="text-2xl">{formatPrice(price)}</span>
          {compareAt && <span className="text-base text-gray-mid line-through">{formatPrice(compareAt)}</span>}
          {compareAt && (
            <span className="text-xs font-medium text-gold">
              Save {Math.round(((compareAt - price) / compareAt) * 100)}%
            </span>
          )}
        </div>

        <p className="text-sm leading-relaxed text-gray-mid">{product.description}</p>

        {product.variants.length > 1 && (
          <div>
            <p className="mb-2.5 text-xs font-medium tracking-wide uppercase">
              {hasSwatches ? "Color" : "Option"}: <span className="text-gray-mid">{variant?.name}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((v) =>
                hasSwatches ? (
                  <button
                    key={v.id}
                    type="button"
                    aria-label={v.name}
                    aria-pressed={variantId === v.id}
                    onClick={() => setVariantId(v.id)}
                    disabled={!v.inStock}
                    className={cn(
                      "h-9 w-9 rounded-full border-2 transition-transform disabled:cursor-not-allowed disabled:opacity-30",
                      variantId === v.id ? "border-gold scale-110" : "border-transparent",
                    )}
                  >
                    <span className="block h-full w-full rounded-full border border-black/10" style={{ backgroundColor: v.swatch }} />
                  </button>
                ) : (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVariantId(v.id)}
                    disabled={!v.inStock}
                    aria-pressed={variantId === v.id}
                    className={cn(
                      "h-10 border px-3.5 text-xs transition-colors disabled:cursor-not-allowed disabled:opacity-30",
                      variantId === v.id ? "border-charcoal bg-charcoal text-background" : "border-border-subtle hover:border-charcoal",
                    )}
                  >
                    {v.name}
                  </button>
                ),
              )}
            </div>
          </div>
        )}

        <div className="flex items-center gap-4" ref={sentinelRef}>
          <div className="flex items-center border border-border-subtle">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="flex h-12 w-11 items-center justify-center hover:bg-surface-muted"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="w-10 text-center text-sm">{quantity}</span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQuantity((q) => q + 1)}
              className="flex h-12 w-11 items-center justify-center hover:bg-surface-muted"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
          <Button size="lg" className="flex-1" onClick={handleAdd} disabled={!variant?.inStock}>
            {addedFlash ? "Added to Bag" : variant?.inStock ? "Add to Bag" : "Out of Stock"}
          </Button>
          <button
            type="button"
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            onClick={() => toggleWishlist(product.id)}
            className="flex h-12 w-12 shrink-0 items-center justify-center border border-border-subtle hover:border-gold"
          >
            <Heart className={cn("h-4.5 w-4.5", isWishlisted && "fill-gold text-gold")} />
          </button>
        </div>

        <ShippingEstimate />
      </div>

      <div
        className={cn(
          "glass fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 px-4 py-3 transition-transform duration-300 sm:px-8",
          showSticky ? "translate-y-0" : "translate-y-full",
        )}
      >
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{product.name}</p>
          <p className="text-xs text-gray-mid">{formatPrice(price)}</p>
        </div>
        <Button onClick={handleAdd} disabled={!variant?.inStock} className="shrink-0">
          {addedFlash ? "Added" : "Add to Bag"}
        </Button>
      </div>
    </>
  );
}
