"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useUiStore } from "@/lib/store/ui-store";
import { useCartStore } from "@/lib/store/cart-store";
import { getProductBySlug } from "@/lib/data/products";
import { Product } from "@/lib/types";
import { ProductMedia } from "@/components/ui/product-media";
import { Rating } from "@/components/ui/rating";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

function QuickViewContent({ product, onClose }: { product: Product; onClose: () => void }) {
  const addLine = useCartStore((s) => s.addLine);
  const [variantId, setVariantId] = useState<string | null>(product.variants[0]?.id ?? null);

  return (
    <>
      <ProductMedia category={product.category} imageKey={product.images[0]} className="aspect-square sm:aspect-auto sm:h-full" />

      <div className="flex flex-col gap-4 p-6">
        <div>
          <p className="text-xs tracking-[0.15em] text-gray-mid uppercase">{product.category.replace("-", " ")}</p>
          <h3 className="mt-1 font-display text-2xl">{product.name}</h3>
        </div>
        <Rating value={product.rating} count={product.reviewCount} />
        <div className="flex items-center gap-2">
          <span className="text-lg">{formatPrice(product.priceCents)}</span>
          {product.compareAtCents && (
            <span className="text-sm text-gray-mid line-through">{formatPrice(product.compareAtCents)}</span>
          )}
        </div>
        <p className="text-sm leading-relaxed text-gray-mid">{product.tagline}</p>

        {product.variants.length > 1 && (
          <div>
            <p className="mb-2 text-xs font-medium tracking-wide uppercase text-gray-mid">
              {product.variants[0].swatch ? "Color" : "Option"}
            </p>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setVariantId(v.id)}
                  aria-pressed={variantId === v.id}
                  className={`h-9 border px-3 text-xs transition-colors ${
                    variantId === v.id ? "border-charcoal bg-charcoal text-background" : "border-border-subtle"
                  }`}
                >
                  {v.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-2 flex flex-col gap-2">
          <Button
            onClick={() => {
              if (variantId) addLine(product.id, variantId, 1);
              onClose();
            }}
          >
            Add to Bag
          </Button>
          <Link
            href={`/product/${product.slug}`}
            onClick={onClose}
            className="text-center text-xs tracking-wide text-gray-mid underline underline-offset-4 hover:text-foreground"
          >
            View full details
          </Link>
        </div>
      </div>
    </>
  );
}

export function QuickViewModal() {
  const quickViewSlug = useUiStore((s) => s.quickViewSlug);
  const closeQuickView = useUiStore((s) => s.closeQuickView);
  const product = quickViewSlug ? getProductBySlug(quickViewSlug) : null;

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeQuickView();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [closeQuickView]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-overlay p-4"
          onClick={closeQuickView}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-3xl grid-cols-1 gap-0 overflow-hidden bg-background shadow-2xl sm:grid-cols-2"
          >
            <button
              type="button"
              aria-label="Close quick view"
              onClick={closeQuickView}
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center bg-background/90 text-foreground"
            >
              <X className="h-4 w-4" />
            </button>

            <QuickViewContent key={product.slug} product={product} onClose={closeQuickView} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
